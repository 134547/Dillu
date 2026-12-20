import { EDITORIAL_ASSETS } from './assets';

export type GalleryCategory =
  | 'All'
  | 'Personal'
  | 'Education'
  | 'Projects'
  | 'Website Designs'
  | 'Posters & Graphics'
  | 'Events & Activities'
  | 'Certificates'
  | 'Creative Work';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  description: string;
  /** Set to a real image path when uploaded; null renders an honest editorial placeholder slot */
  imageUrl: string | null;
  /** Optional flag indicating decorative editorial artwork rather than a personal photo/screenshot */
  isEditorialArtwork?: boolean;
  /** Optional live URL if linked to a real project */
  liveUrl?: string | null;
  /** Masonry visual proportion */
  span?: 'wide' | 'tall' | 'standard';
  /** Controls object-position cropping for portraits, posters, and stage photos */
  objectPosition?: 'top' | 'center' | 'bottom';
  /** Optional clockwise CSS rotation in degrees for sideways photos */
  rotateDeg?: number;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Personal',
  'Education',
  'Projects',
  'Website Designs',
  'Posters & Graphics',
  'Events & Activities',
  'Certificates',
  'Creative Work',
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'personal-portrait',
    title: 'Dilshad Ansari — Portrait',
    category: 'Personal',
    description: 'Updated personal portrait used across the portfolio hero and profile sections.',
    imageUrl: EDITORIAL_ASSETS.dilshadPortrait,
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'stage-award-ceremony',
    title: 'Stage Award Recognition — Darul Huda',
    category: 'Events & Activities',
    description:
      'On-stage recognition moment at Darul Huda with the Arts Runners Up rolling trophy displayed in the foreground.',
    imageUrl: '/assets/aistudio/IMG_20260915_163506_e4b7b21e.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'painting-beach',
    title: 'Watercolor Painting by the Shore',
    category: 'Creative Work',
    description:
      'Outdoor watercolor landscape painting session on the beach beside a traditional fishing boat.',
    imageUrl: '/assets/aistudio/file_0000000021948211a8afcf6dbe116dcf_86296bf6.png',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'poster-noesis-khayal',
    title: 'NOESIS — Khayal 2K26 Team Poster',
    category: 'Posters & Graphics',
    description:
      'Official team leadership poster for NOESIS (Khayal 2K26), featuring Dilshad Ansari in the Manager role.',
    imageUrl: '/assets/aistudio/file_00000000e30481fdb88dbe483095d9e6_fa929851.png',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'audio-console-operating',
    title: 'Operating Sound Console & Stage Audio',
    category: 'Events & Activities',
    description:
      'Managing live audio levels and mixing controls during institutional program sessions.',
    imageUrl: '/assets/aistudio/IMG-20260906-WA0002_6bd8467f.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'proj-svn',
    title: 'S.V.N Gurukulam School Management',
    category: 'Projects',
    description:
      'Live homepage capture of Swami Vivekanand Gurukulam Residential School management portal.',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-19_073707_b20eda78.png',
    liveUrl: 'https://svngurukulam.vercel.app/',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'proj-gausiya',
    title: 'Madarsa Gausiya Management Portal',
    category: 'Website Designs',
    description:
      'Live homepage capture of Madarsa Gausiya Razvia, Islamnagar institutional management portal.',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-19_073816_680187a6.png',
    liveUrl: 'https://gausiya-madarsa.vercel.app/',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'proj-ilm',
    title: 'ILM — Integrated Learning Master Portal',
    category: 'Projects',
    description:
      'Live homepage capture of the Integrated Learning Master academic portal across Classes U1–U6.',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-19_152859_f9e8071a.png',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'painting-landscape-study',
    title: 'Landscape Painting — Mosque & Trees',
    category: 'Creative Work',
    description:
      'Hand-painted acrylic landscape artwork depicting greenery, sky, a pathway, and architectural silhouettes.',
    imageUrl: '/assets/aistudio/IMG_20260912_193146_d8507254.jpg',
    rotateDeg: -90,
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'audio-uhf-mic',
    title: 'Wireless UHF Microphone Soundcheck',
    category: 'Events & Activities',
    description:
      'Checking UHF wireless microphone frequency (866.25 MHz) and signal readiness ahead of stage events.',
    imageUrl: '/assets/aistudio/IMG-20260830-WA0000_ed8446fb.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'audio-mixer-rack',
    title: 'Sound Mixer & Amplifier Rack Setup',
    category: 'Events & Activities',
    description:
      'SMProfessional mixing console paired with equalizer and Ahuja amplifier rack used for event audio operations.',
    imageUrl: '/assets/aistudio/IMG-20260830-WA0001_47169691.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'personal-beach-moment',
    title: 'Beach Excursion with Classmates',
    category: 'Personal',
    description: 'Outdoor coastal moment captured during a class outing by the sea.',
    imageUrl: '/assets/aistudio/1773730995202_ae2b707d.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'art-geometry',
    title: 'Geometric Study — Knowledge & Structure',
    category: 'Creative Work',
    description:
      'Decorative editorial artwork blending architectural geometry with calm emerald-green lighting.',
    imageUrl: EDITORIAL_ASSETS.heroGeometry,
    isEditorialArtwork: true,
    span: 'wide',
  },
  {
    id: 'art-library',
    title: 'Study & Literature Mood',
    category: 'Education',
    description:
      'Decorative editorial still life representing reading, Islamic history, and continuous learning.',
    imageUrl: EDITORIAL_ASSETS.editorialLibrary,
    isEditorialArtwork: true,
    span: 'standard',
  },
  {
    id: 'proj-vidtube',
    title: 'Vid-Tube Video Platform',
    category: 'Projects',
    description:
      'Live interface capture of the Vid-Tube video-sharing web application featuring feed, shorts, upload, and library views.',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-19_152820_65d9c757.png',
    liveUrl: 'https://vid-tube.zite.so/',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'art-digital',
    title: 'Layered Digital Architecture',
    category: 'Website Designs',
    description:
      'Abstract editorial artwork evoking structured digital systems and web interfaces.',
    imageUrl: EDITORIAL_ASSETS.digitalCraft,
    isEditorialArtwork: true,
    span: 'standard',
  },
  {
    id: 'proj-bollo',
    title: 'Bol-Lo Social & Chat App',
    category: 'Projects',
    description:
      'Live homepage capture of Bol-Lo — social posts, 24-hour status, private chats, voice/video calls, and AI features.',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-19_152844_13f7c342.png',
    liveUrl: 'https://bol-lo.zite.so/',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'proj-oneai',
    title: 'One AI Workspace',
    category: 'Projects',
    description:
      'Live interface capture of One AI featuring multi-provider AI chat, Homework Help, Math Solver, Deep Research, Writing Studio, PPT/PDF/DOCX tools, and more.',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-19_153057_c90adb1a.png',
    liveUrl: 'https://one-ai.zite.so/',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'proj-afnan-friends',
    title: 'Afnan Friends — 23rd Batch of DHIU NIICS',
    category: 'Education',
    description:
      'Live capture of the Afnan Portal Education ERP covering students, teachers, attendance, exams, fees, library, transport, hostel, and chat.',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-19_153506_e79f6419.png',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'proj-reyaz-shopping',
    title: 'Reyaz Shopping Center',
    category: 'Website Designs',
    description:
      'Storefront homepage capture for Reyaz Shopping Center (Horanda Alias Ramgarh, Palamu) featuring Men, Women, Kids, Traditional Wear, and WhatsApp support.',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-19_153743_b06d198e.png',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'cert-slot-leader',
    title: 'Leadership & Academic Certificates',
    category: 'Certificates',
    description:
      'NOESIS — Khayal 2K26 leadership team visual featuring Dilshad Ansari in the Manager role alongside the team Leader and Assistant Leader.',
    imageUrl: '/assets/aistudio/image_1dc986b7.png',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'art-islamic',
    title: 'Carved Pattern Motif',
    category: 'Creative Work',
    description: 'Abstract geometric artwork celebrating Islamic artistic heritage and precision.',
    imageUrl: EDITORIAL_ASSETS.islamicKnowledge,
    isEditorialArtwork: true,
    span: 'wide',
  },
];
