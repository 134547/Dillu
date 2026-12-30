import { useEffect, useRef, useState } from 'react';

export interface TypographyPortraitProps {
  src: string;
  alt: string;
  words?: string[];
  /** Custom stray floating serif letters scattered around silhouette edges */
  initials?: string[];
  objectPosition?: 'top' | 'center' | 'bottom';
  aspect?: 'portrait' | 'landscape';
  aspectClass?: string;
  className?: string;
  /** Optional callback once rendered data URL is ready (useful for HD PNG downloads) */
  onReady?: (dataUrl: string) => void;
  /** Render immediately even before entering viewport (used in hero/modal) */
  eager?: boolean;
}

export const DEFAULT_LETTER_WORDS = [
  'SUCCESS',
  'FOCUS',
  'DILSHAD',
  'ANSARI',
  'FAITH',
  'AMBITION',
  'DISCIPLINE',
  'PURPOSE',
  'PASSION',
  'SCHOLAR',
  'CREATOR',
  'DREAM',
  'STRENGTH',
  'COURAGE',
  'PATIENCE',
  'DEDICATION',
  'CONSISTENCY',
  'ENERGY',
  'MIND',
  'HOPE',
  'POSITIVE',
  'FIQH',
  'DILLU',
  'DHIU',
  'NIICS',
  'EL-RECORRIDO',
];

export const DEFAULT_LETTER_INITIALS = [
  'D', 'A', 'S', 'F', 'a', 'm', 'y', 'Z', 'i', 'u', 'n', 'e', 'r', 's', 'k', 'b', 'x', 'B',
];

/** Module-level cache so each photo is only processed once per session */
const letterArtCache = new Map<string, string>();
const inFlightRenders = new Map<string, Promise<string>>();

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

function buildCacheKey(
  src: string,
  aspect: 'portrait' | 'landscape',
  objectPosition: 'top' | 'center' | 'bottom',
  words: string[]
) {
  return `v3-ink|${src}|${aspect}|${objectPosition}|${words.slice(0, 4).join(',')}`;
}

/**
 * Generates an iconic high-contrast editorial typography poster matching the
 * white-paper / ink-black-silhouette style:
 *  - Clean off-white paper with faint background manuscript text
 *  - High-contrast ink portrait keeping warm subtle natural skin/accent color
 *  - Crisp WHITE uppercase serif words knocked out strictly INSIDE deep black shadow areas
 *  - Subtle engraved micro-text lightly woven in mid-tones so the face stays razor-sharp
 *  - Bursting black ink splatters & stray floating serif letters around the outer edges
 */
export async function generateLetterArtDataUrl(
  src: string,
  words: string[] = DEFAULT_LETTER_WORDS,
  initials: string[] = DEFAULT_LETTER_INITIALS,
  objectPosition: 'top' | 'center' | 'bottom' = 'top',
  aspect: 'portrait' | 'landscape' = 'portrait'
): Promise<string> {
  const cacheKey = buildCacheKey(src, aspect, objectPosition, words);
  const cached = letterArtCache.get(cacheKey);
  if (cached) return cached;

  const existing = inFlightRenders.get(cacheKey);
  if (existing) return existing;

  const job = (async () => {
    try {
      await Promise.race([
        document.fonts?.ready ?? Promise.resolve(),
        new Promise((r) => window.setTimeout(r, 450)),
      ]);
    } catch {
      // Ignore font API errors
    }

    const img = await loadImage(src);
    const W = aspect === 'landscape' ? 820 : 660;
    const H = aspect === 'landscape' ? 512 : 880;
    const rng = mulberry32(hashString(cacheKey));

    // Combine caller's words (uppercased) with the bold motivational/signature bank
    const mergedWords = Array.from(
      new Set([
        ...words.map((w) => w.toUpperCase()),
        ...DEFAULT_LETTER_WORDS,
      ])
    ).filter((w) => w.length >= 2);

    // 1. Draw cover-cropped original photo onto offscreen sample canvas
    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = W;
    sampleCanvas.height = H;
    const sCtx = sampleCanvas.getContext('2d', { willReadFrequently: true });
    if (!sCtx) return src;

    const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
    const targetRatio = W / H;
    let drawW = W;
    let drawH = H;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > targetRatio) {
      drawH = H;
      drawW = H * imgRatio;
      offsetX = -(drawW - W) / 2;
    } else {
      drawW = W;
      drawH = W / imgRatio;
      if (objectPosition === 'top') {
        offsetY = -(drawH - H) * 0.08;
      } else if (objectPosition === 'bottom') {
        offsetY = -(drawH - H) * 0.85;
      } else {
        offsetY = -(drawH - H) * 0.36;
      }
    }

    sCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
    const orig = sCtx.getImageData(0, 0, W, H);
    const origData = orig.data;

    // 2. Build styled high-contrast ink photo + luminance darkness mask for white-word knockouts
    const inkCanvas = document.createElement('canvas');
    inkCanvas.width = W;
    inkCanvas.height = H;
    const inkCtx = inkCanvas.getContext('2d');

    const darkMaskCanvas = document.createElement('canvas');
    darkMaskCanvas.width = W;
    darkMaskCanvas.height = H;
    const dmCtx = darkMaskCanvas.getContext('2d');

    if (!inkCtx || !dmCtx) return src;

    const inkImg = inkCtx.createImageData(W, H);
    const dmImg = dmCtx.createImageData(W, H);
    const inkD = inkImg.data;
    const dmD = dmImg.data;

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const idx = (y * W + x) * 4;
        const r = origData[idx];
        const g = origData[idx + 1];
        const b = origData[idx + 2];

        // Perceived luminance
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;

        // Crisp editorial S-curve contrast pushing deep tones to ink black & lights to clean paper
        const t = lum / 255;
        const contrasted =
          t < 0.5
            ? 2 * t * t * 0.96
            : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const mono = Math.max(8, Math.min(250, contrasted * 255));

        // Preserve subtle natural warm/vivid color accents (face warmth, lips, sky/water hints)
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const sat = maxC > 0 ? (maxC - minC) / maxC : 0;
        const colorKeep = sat > 0.28 && lum > 55 && lum < 220 ? 0.34 : 0.16;

        // Radial subject feather so edges dissolve organically into white paper
        const nx = (x - W * 0.5) / (W * 0.46);
        const ny = (y - H * 0.47) / (H * 0.48);
        const dist = Math.sqrt(nx * nx + ny * ny);
        const edgeAlpha =
          dist < 0.72
            ? 1
            : dist > 1.06
              ? 0
              : Math.pow(1 - (dist - 0.72) / 0.34, 1.35);

        inkD[idx] = Math.round(mono * (1 - colorKeep) + r * colorKeep);
        inkD[idx + 1] = Math.round(mono * (1 - colorKeep) + g * colorKeep);
        inkD[idx + 2] = Math.round(mono * (1 - colorKeep) + b * colorKeep);
        inkD[idx + 3] = Math.round(255 * edgeAlpha);

        // Darkness mask: crisp alpha ONLY where photo is genuinely dark (hair, jacket, shadows)
        const darkAlpha =
          lum < 108 ? Math.min(1, (112 - lum) / 48) * edgeAlpha : 0;
        dmD[idx] = 255;
        dmD[idx + 1] = 255;
        dmD[idx + 2] = 255;
        dmD[idx + 3] = Math.round(255 * darkAlpha);
      }
    }

    inkCtx.putImageData(inkImg, 0, 0);
    dmCtx.putImageData(dmImg, 0, 0);

    // 3. Final poster canvas — crisp off-white paper background
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return src;

    ctx.fillStyle = '#FAF9F5';
    ctx.fillRect(0, 0, W, H);

    // Faint vintage manuscript / newspaper lines on the white paper background
    ctx.save();
    for (let y = 14; y < H; y += 20) {
      let x = -8 + rng() * 16;
      while (x < W) {
        const wText = mergedWords[Math.floor(rng() * mergedWords.length)];
        const sz = 8 + rng() * 8;
        ctx.font = `${rng() < 0.45 ? 'italic ' : ''}400 ${sz.toFixed(1)}px "Cormorant Garamond", Georgia, serif`;
        ctx.fillStyle = `rgba(24, 24, 24, ${(0.045 + rng() * 0.045).toFixed(3)})`;
        ctx.fillText(wText.toLowerCase(), x, y);
        x += ctx.measureText(wText).width + 10 + rng() * 18;
      }
    }
    ctx.restore();

    // Paint the sharp high-contrast editorial ink photo cleanly onto the paper
    ctx.drawImage(inkCanvas, 0, 0);

    // 4. WHITE UPPERCASE WORDS KNOCKED OUT STRICTLY INSIDE BLACK INK SHADOWS
    const textLayer = document.createElement('canvas');
    textLayer.width = W;
    textLayer.height = H;
    const tCtx = textLayer.getContext('2d');
    if (tCtx) {
      tCtx.fillStyle = 'rgba(248, 247, 242, 0.96)';
      tCtx.textBaseline = 'middle';

      // Dense neat rows of crisp uppercase condensed serif words covering shadow zones
      let cursor = Math.floor(rng() * mergedWords.length);
      for (let y = 16; y < H - 14; y += 16.5) {
        let x = -6 + (rng() * 12);
        while (x < W - 6) {
          const wText = mergedWords[cursor % mergedWords.length];
          cursor++;
          const sz = 10 + (rng() < 0.25 ? 6 : rng() * 3.5);
          tCtx.font = `700 ${sz.toFixed(1)}px "Barlow Condensed", "Cormorant Garamond", Georgia, sans-serif`;
          const mw = tCtx.measureText(wText).width;
          tCtx.fillText(wText, x, y);
          x += mw + 5 + rng() * 5;
        }
      }

      // Dramatic oversized tilted hero display words (like "SUCCESS", "ENERGY", "FOCUS")
      const heroWords = [
        { word: mergedWords[0] || 'SUCCESS', x: W * 0.5, y: H * (aspect === 'landscape' ? 0.72 : 0.64), size: aspect === 'landscape' ? 66 : 74, rot: -0.14 },
        { word: mergedWords[1] || 'FOCUS', x: W * 0.28, y: H * (aspect === 'landscape' ? 0.24 : 0.16), size: aspect === 'landscape' ? 50 : 54, rot: -0.05 },
        { word: mergedWords[2] || 'DILSHAD', x: W * 0.22, y: H * (aspect === 'landscape' ? 0.58 : 0.78), size: aspect === 'landscape' ? 42 : 48, rot: -1.52 },
        { word: mergedWords[3] || 'ANSARI', x: W * 0.68, y: H * (aspect === 'landscape' ? 0.84 : 0.82), size: aspect === 'landscape' ? 40 : 44, rot: -0.04 },
      ];
      for (const hw of heroWords) {
        tCtx.save();
        tCtx.translate(hw.x, hw.y);
        tCtx.rotate(hw.rot);
        tCtx.textAlign = 'center';
        tCtx.font = `700 ${hw.size}px "Barlow Condensed", "Cormorant Garamond", Georgia, sans-serif`;
        tCtx.fillStyle = '#FFFFFF';
        tCtx.fillText(hw.word, 0, 0);
        tCtx.restore();
      }

      // Mask white typography strictly to deep black shadow regions of the real photo!
      tCtx.globalCompositeOperation = 'destination-in';
      tCtx.drawImage(darkMaskCanvas, 0, 0);

      ctx.drawImage(textLayer, 0, 0);
    }

    // 5. Ultra-subtle fine engraved micro-words lightly touching mid-tones (keeps face razor clear!)
    ctx.save();
    ctx.textBaseline = 'middle';
    let mCursor = 0;
    for (let y = 18; y < H - 18; y += 13) {
      let x = 10 + rng() * 14;
      while (x < W - 12) {
        const cx = Math.min(W - 1, Math.round(x + 12));
        const cy = Math.min(H - 1, Math.round(y));
        const idx = (cy * W + cx) * 4;
        const lum = 0.299 * origData[idx] + 0.587 * origData[idx + 1] + 0.114 * origData[idx + 2];
        if (lum >= 115 && lum <= 205 && rng() < 0.45) {
          const word = mergedWords[mCursor % mergedWords.length].toLowerCase();
          mCursor++;
          ctx.font = `500 6.5px "Cormorant Garamond", Georgia, serif`;
          ctx.fillStyle = 'rgba(20, 20, 20, 0.22)';
          ctx.fillText(word, x, y);
          x += ctx.measureText(word).width + 10;
        } else {
          x += 18 + rng() * 12;
        }
      }
    }
    ctx.restore();

    // 6. Bursting black ink splatters radiating from the silhouette edges onto white paper
    for (let i = 0; i < 290; i++) {
      const angle = rng() * Math.PI * 2;
      const rad = 0.58 + rng() * 0.42;
      const sx = W * 0.5 + Math.cos(angle) * W * 0.46 * rad;
      const sy = H * 0.48 + Math.sin(angle) * H * 0.46 * rad;
      const rDot = 0.7 + rng() * (rad > 0.78 ? 2.6 : 1.7);
      ctx.fillStyle = `rgba(12, 12, 14, ${(0.35 + rng() * 0.58).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, rDot, 0, Math.PI * 2);
      ctx.fill();
    }

    // 7. Stray floating black serif letters around the outer white paper margin
    for (let i = 0; i < 34; i++) {
      const angle = (i / 34) * Math.PI * 2 + (rng() - 0.5) * 0.3;
      const rad = 0.76 + rng() * 0.24;
      const px = W * 0.5 + Math.cos(angle) * W * 0.47 * rad;
      const py = H * 0.48 + Math.sin(angle) * H * 0.47 * rad;
      if (px < 8 || px > W - 22 || py < 16 || py > H - 16) continue;
      const ch = initials[Math.floor(rng() * initials.length)];
      const sz = 11 + rng() * 16;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate((rng() - 0.5) * 0.8);
      ctx.font = `${rng() < 0.45 ? 'italic ' : ''}700 ${sz.toFixed(0)}px "Cormorant Garamond", Georgia, serif`;
      ctx.fillStyle = `rgba(12, 12, 14, ${(0.55 + rng() * 0.4).toFixed(2)})`;
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    }

    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
    letterArtCache.set(cacheKey, dataUrl);
    return dataUrl;
  })();

  inFlightRenders.set(cacheKey, job);
  try {
    return await job;
  } finally {
    inFlightRenders.delete(cacheKey);
  }
}

/**
 * Lightweight hook returning the cached Typography Letter-Art data URL for any photo,
 * falling back cleanly to the original URL while rendering on first view.
 */
export function useLetterArtUrl(
  src: string,
  enabled: boolean,
  words: string[] = DEFAULT_LETTER_WORDS,
  objectPosition: 'top' | 'center' | 'bottom' = 'top',
  aspect: 'portrait' | 'landscape' = 'landscape'
): string {
  const wordsKey = words.slice(0, 4).join(',');
  const cacheKey = buildCacheKey(src, aspect, objectPosition, words);
  const [rendered, setRendered] = useState<string | null>(() =>
    enabled ? letterArtCache.get(cacheKey) ?? null : null
  );

  useEffect(() => {
    if (!enabled || !src) {
      setRendered(null);
      return;
    }
    const hit = letterArtCache.get(cacheKey);
    if (hit) {
      setRendered(hit);
      return;
    }
    let alive = true;
    generateLetterArtDataUrl(src, words, DEFAULT_LETTER_INITIALS, objectPosition, aspect)
      .then((out) => {
        if (alive) setRendered(out);
      })
      .catch(() => {
        // Keep fallback src
      });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, src, cacheKey, wordsKey, objectPosition, aspect]);

  return enabled && rendered ? rendered : src;
}

export function TypographyPortrait({
  src,
  alt,
  words = DEFAULT_LETTER_WORDS,
  initials = DEFAULT_LETTER_INITIALS,
  objectPosition = 'top',
  aspect = 'portrait',
  aspectClass = 'aspect-[3/4]',
  className = '',
  onReady,
  eager = false,
}: TypographyPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(eager);
  const cacheKey = buildCacheKey(src, aspect, objectPosition, words);
  const [dataUrl, setDataUrl] = useState<string | null>(() => letterArtCache.get(cacheKey) ?? null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (eager || visible) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin: '260px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [eager, visible]);

  useEffect(() => {
    if (!visible || !src) return;
    let active = true;
    const hit = letterArtCache.get(cacheKey);
    if (hit) {
      setDataUrl(hit);
      onReady?.(hit);
      return;
    }
    setFailed(false);
    generateLetterArtDataUrl(src, words, initials, objectPosition, aspect)
      .then((url) => {
        if (!active) return;
        setDataUrl(url);
        onReady?.(url);
      })
      .catch(() => {
        if (!active) return;
        setFailed(true);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, src, cacheKey, objectPosition, aspect]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#FAF9F5] ${aspectClass} ${className}`}
    >
      {dataUrl ? (
        <img
          src={dataUrl}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : failed ? (
        <img
          src={src}
          alt={alt}
          className={`h-full w-full object-cover ${
            objectPosition === 'top' ? 'object-top' : 'object-center'
          }`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#FAF9F5] p-4 text-center">
          <p className="font-editorial-serif text-lg italic text-neutral-600 animate-pulse">
            Crafting Ink Poster…
          </p>
        </div>
      )}
    </div>
  );
}
