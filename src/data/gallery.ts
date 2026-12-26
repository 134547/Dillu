import { EDITORIAL_ASSETS } from './assets';

export type GalleryCategory =
  | 'All'
  | 'Personal'
  | 'Trip'
  | 'DHIU Campus'
  | 'Khayal 2K26'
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
  'Trip',
  'DHIU Campus',
  'Khayal 2K26',
  'Projects',
  'Website Designs',
  'Posters & Graphics',
  'Events & Activities',
  'Certificates',
  'Creative Work',
];

export const galleryItems: GalleryItem[] = [
  /* ── Featured Campus Banner ── */
  {
    id: 'dhiu-campus-flowers',
    title: 'Darul Huda Islamic University — Campus View',
    category: 'DHIU Campus',
    description:
      'Darul Huda Islamic University main domed building framed by golden cosmos flowers beneath dramatic skies.',
    imageUrl: '/assets/aistudio/IMG-20260827-WA0000_1fd3dad1.jpg',
    objectPosition: 'center',
    span: 'wide',
  },

  /* ── Personal Portraits (Featured up front) ── */
  {
    id: 'personal-portrait',
    title: 'Dilshad Ansari — Portrait',
    category: 'Personal',
    description: 'Primary white-turban portrait featured on the hero slideshow and profile sections.',
    imageUrl: EDITORIAL_ASSETS.dilshadPortrait,
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'personal-dhiu-seated',
    title: 'Dilshad Ansari at Darul Huda Campus',
    category: 'Personal',
    description: 'Campus portrait seated outdoors with the Darul Huda Islamic University building in the background.',
    imageUrl: '/assets/aistudio/IMG_20260319_083239_172_21b9fa83.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'personal-reflection-portrait',
    title: 'Student & Developer — Campus Reflection',
    category: 'Personal',
    description: 'Front portrait in white turban with Darul Huda Islamic University reflected in the glass behind.',
    imageUrl: '/assets/aistudio/image_1779798056155_b1e3b49a.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'personal-outdoor-palms',
    title: 'Outdoor Portrait — DHIU Campus',
    category: 'Personal',
    description: 'Outdoor portrait captured among lush green palms around campus.',
    imageUrl: '/assets/aistudio/image_5ea398dc.png',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'personal-office-front',
    title: 'Outside the Campus Office',
    category: 'Personal',
    description: 'Standing in front of the university office building (المكتب OFFICE) at DHIU.',
    imageUrl: '/assets/aistudio/IMG_20260319_083435_242_570ede87.jpg',
    objectPosition: 'top',
    span: 'standard',
  },

  /* ── Trip & Travel Memories — "El-Recorrido" · Afnan Friends ── */
  {
    id: 'trip-el-recorrido-boating-group',
    title: 'El-Recorrido — Boating with Afnan Friends',
    category: 'Trip',
    description:
      'Kayaking together during the “El-Recorrido” Afnan Friends trip — riding red and blue kayaks through scenic forest waters in bright orange life jackets.',
    imageUrl: '/assets/aistudio/1000070371_bc907021.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'trip-el-recorrido-kayaking-selfie',
    title: 'El-Recorrido — River Kayaking Selfie',
    category: 'Trip',
    description:
      'Smiling kayaking selfie on calm river waters during “El-Recorrido” with Afnan Friends.',
    imageUrl: '/assets/aistudio/1000070367_f1dd445b.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'trip-el-recorrido-kayaking-action',
    title: 'El-Recorrido — Kayaking Adventure',
    category: 'Trip',
    description:
      'Mid-river boating moment in a red kayak with paddles across the water on the “El-Recorrido” Afnan Friends trip.',
    imageUrl: '/assets/aistudio/1000070372_66b3711d.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'trip-el-recorrido-paddling-green',
    title: 'El-Recorrido — Paddling Through Green Waters',
    category: 'Trip',
    description:
      'Clear water and overhanging trees framing our kayaking run during “El-Recorrido” with Afnan Friends.',
    imageUrl: '/assets/aistudio/1000070366_2e801562.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'trip-el-recorrido-rocky-hill-crew',
    title: 'El-Recorrido — Rocky Hill Crew',
    category: 'Trip',
    description:
      'Low-angle group shot sitting along the steep rocky cliff face beneath clear blue skies during the “El-Recorrido” Afnan Friends trip.',
    imageUrl: '/assets/aistudio/1000070263_cdf97b7b.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'trip-el-recorrido-cliff-smile',
    title: 'El-Recorrido — Smiling on the Cliff',
    category: 'Trip',
    description:
      'Wide low-angle group memory resting on the rocky hillside during “El-Recorrido” with Afnan Friends.',
    imageUrl: '/assets/aistudio/1000070255_5bd3800c.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'trip-el-recorrido-hilltop-hangout',
    title: 'El-Recorrido — Hilltop Hangout',
    category: 'Trip',
    description:
      'Relaxed moment perched on the rugged hill rocks with Afnan Friends during “El-Recorrido”.',
    imageUrl: '/assets/aistudio/1000070261_a6f772ce.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'trip-el-recorrido-cliffside-friends',
    title: 'El-Recorrido — Cliffside Friends',
    category: 'Trip',
    description:
      'Resting together on the rocky mountain slope during our “El-Recorrido” Afnan Friends excursion.',
    imageUrl: '/assets/aistudio/1000070262_32ae334d.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'trip-el-recorrido-mountain-rock-view',
    title: 'El-Recorrido — Mountain Rock View',
    category: 'Trip',
    description:
      'Group snapshot set against the towering rock face on the “El-Recorrido” Afnan Friends hill trip.',
    imageUrl: '/assets/aistudio/1000070259_2867c45d.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'trip-el-recorrido-wide-rock-view',
    title: 'El-Recorrido — Wide Rocky Hill View',
    category: 'Trip',
    description:
      'Capturing the full scale of the rocky hill climb with friends during “El-Recorrido” — Afnan Friends.',
    imageUrl: '/assets/aistudio/1000070260_44c9a2a2.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'trip-el-recorrido-scenic-walkway',
    title: 'El-Recorrido — Scenic Walkway',
    category: 'Trip',
    description:
      'Strolling along the walled scenic lookout walkway overlooking green hills during “El-Recorrido” with Afnan Friends.',
    imageUrl: '/assets/aistudio/1000070373_ac6f3aa9.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'trip-hill-closeup-monkey',
    title: 'Hill Trip Portrait — Forest View',
    category: 'Trip',
    description:
      'Close-up mountain trip portrait from “El-Recorrido” · Afnan Friends with lush green forest hills and a curious monkey resting on the wall behind.',
    imageUrl: '/assets/aistudio/1000070093_6b252998.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'trip-mountain-road-wide',
    title: 'Mountain Road Trip — Valley Backdrop',
    category: 'Trip',
    description:
      'Full-view roadside snapshot framed by tall misty green hills during the “El-Recorrido” Afnan Friends road trip.',
    imageUrl: '/assets/aistudio/1000070091_8a9b4dc3.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'trip-hill-road-standing',
    title: 'On the Way — Hilltop Road',
    category: 'Trip',
    description:
      'Travel stop along the winding mountain road overlooking dense forest slopes during “El-Recorrido” · Afnan Friends.',
    imageUrl: '/assets/aistudio/1000070090_1a2c8a1d.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'trip-walking-misty-valley',
    title: 'Walking Toward the Misty Hills',
    category: 'Trip',
    description:
      'Candid walk along the quiet edge of the hill road facing the misty green valley on the “El-Recorrido” Afnan Friends trip.',
    imageUrl: '/assets/aistudio/1000070089_4fbac609.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'trip-friends-roadside',
    title: 'Road Trip Moment with Friends',
    category: 'Trip',
    description:
      'Candid travel moment with Afnan Friends beside the car overlooking green mountain trees during “El-Recorrido”.',
    imageUrl: '/assets/aistudio/1000070112_a962fd8c.jpg',
    objectPosition: 'top',
    span: 'standard',
  },

  /* ── Khayal 2K26 Wide Highlights Collage ── */
  {
    id: 'khayal-glimpses-collage',
    title: 'Glimpses of Khayal 2K26 — Sports & Arts Fest',
    category: 'Khayal 2K26',
    description:
      'Wide collage capturing sports competitions, stage performances, judges, controllers, and inaugural highlights from Khayal 2K26 at Darul Huda.',
    imageUrl: '/assets/aistudio/Noesis_COLLAGE_DIGITAL_394b38fa.jpg',
    objectPosition: 'center',
    span: 'wide',
  },

  /* ── All 4 Khayal 2K26 Teams + Controllers ── */
  {
    id: 'poster-noesis-khayal',
    title: 'NOESIS — Khayal 2K26 Team Poster',
    category: 'Khayal 2K26',
    description:
      'Official team leadership poster for NOESIS (Khayal 2K26), featuring Dilshad Ansari in the Manager role alongside Leader and Asst. LDR.',
    imageUrl: '/assets/aistudio/file_00000000e30481fdb88dbe483095d9e6_fa929851.png',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'poster-kairos-khayal',
    title: 'KAIROS — Khayal 2K26 Team Poster',
    category: 'Khayal 2K26',
    description:
      'Official team leadership poster for KAIROS (Khayal 2K26) featuring the Leader, Manager, and Assistant Leader.',
    imageUrl: '/assets/aistudio/IMG-20260909-WA0009_3a78b559.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'poster-logos-khayal',
    title: 'LOGOS — Khayal 2K26 Team Poster',
    category: 'Khayal 2K26',
    description:
      'Official team leadership poster for LOGOS (Khayal 2K26) featuring the Leader, Manager, and Assistant Leader.',
    imageUrl: '/assets/aistudio/IMG-20260909-WA0008_14228b69.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'poster-ontos-khayal',
    title: 'ONTOS — Khayal 2K26 Team Poster',
    category: 'Khayal 2K26',
    description:
      'Official team leadership poster for ONTOS (Khayal 2K26) featuring the Leader, Manager, and Assistant Leader.',
    imageUrl: '/assets/aistudio/IMG-20260909-WA0010_3b16f92b.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-controllers-poster',
    title: 'Art-Fest CONTROLLERS 2K26',
    category: 'Khayal 2K26',
    description:
      'Official Khayal 2K26 Art-Fest Controllers poster honoring the event coordination team.',
    imageUrl: '/assets/aistudio/IMG-20260909-WA0006_17f083b1.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-controllers-field',
    title: 'Sports Fest Controllers on Duty',
    category: 'Khayal 2K26',
    description:
      'Event controllers overseeing outdoor Sports Fest competitions with whistles during match play.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0097_ce99271d.jpg',
    objectPosition: 'top',
    span: 'standard',
  },

  /* ── Judges & Scoring Panel ── */
  {
    id: 'khayal-judge-mic',
    title: 'Judge Panel — Live Session Commentary',
    category: 'Khayal 2K26',
    description: 'Judge addressing the stage session with scoring materials during Khayal 2K26.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0076_c0d53874.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-judge-frame',
    title: 'Judging Desk — Khayal Frame',
    category: 'Khayal 2K26',
    description: 'Featured Khayal 2K26 graphic frame highlighting a member of the judging panel.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0026_eeeeb3ca.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-judges-discussion',
    title: 'Judges Reviewing Evaluation Notes',
    category: 'Khayal 2K26',
    description: 'Two judges consulting notes and evaluation sheets during competitive rounds.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0025_2928d931.jpg',
    objectPosition: 'top',
    span: 'standard',
  },

  /* ── Candidates, Stage & Campus Media ── */
  {
    id: 'khayal-candidate-podium',
    title: 'Candidate Speech at Podium',
    category: 'Khayal 2K26',
    description: 'Candidate delivering an energetic speech while student scorers record notes beside the podium.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0106_c06fc4a7.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-candidate-stage',
    title: 'Stage Contestant — Khayal Backdrop',
    category: 'Khayal 2K26',
    description: 'Candidate presenting on stage in front of the Khayal event backdrop.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0109_f8941948.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-candidates-group-song',
    title: 'Group Performance — Khayal BAHISHT',
    category: 'Khayal 2K26',
    description: 'Three candidates performing together on stage during the Khayal Arts Fest.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0068_1cac5893.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-stage-panel',
    title: 'Stage Host & Candidate Panel — Khayal ’26',
    category: 'Khayal 2K26',
    description: 'Interactive stage program featuring the host and seated participants on the BAHISHT stage.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0107_5b90103d.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-candidate-writing',
    title: 'Candidate Writing Session',
    category: 'Khayal 2K26',
    description: 'Khayal 2K26 graphic frame featuring a focused candidate during a writing competition.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0020_46fac08a.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-computer-lab',
    title: 'Computer Lab — Digital Competition',
    category: 'Khayal 2K26',
    description: 'Participant working intently at a desktop workstation during a digital event.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0105_93af7113.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-night-flag',
    title: 'Night Arts Fest Crowd & Flag',
    category: 'Khayal 2K26',
    description: 'Vibrant evening audience waving team flags under festival lights.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0027_02637de6.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'khayal-night-stage-wide',
    title: 'Khayal Arts Fest — Evening Audience View',
    category: 'Khayal 2K26',
    description: 'Wide view of spectators gathered before the lit BAHISHT stage at Darul Huda.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0029_99e6ce4f.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'khayal-photo-booth',
    title: 'Khayal Arts Fest Photo Frame',
    category: 'Khayal 2K26',
    description: 'Student posing inside the lit Khayal Darul Huda Arts Fest NIICS frame.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0037_4aff00e7.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-campus-filming',
    title: 'Filming Before DHIU Main Building',
    category: 'Khayal 2K26',
    description: 'Capturing outdoor video footage directly in front of Darul Huda Islamic University.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0077_845b71fa.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-campus-reel',
    title: 'Campus Reel Recording',
    category: 'Khayal 2K26',
    description: 'On-campus video recording moment in the Darul Huda courtyard.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0073_191d540a.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-cricket-action',
    title: 'Sports Fest Cricket — Match Action',
    category: 'Khayal 2K26',
    description: 'Batsman striking the ball during a lively campus cricket match.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0099_45327688.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-cricket-courtyard',
    title: 'Courtyard Cricket Match',
    category: 'Khayal 2K26',
    description: 'Students gathered around the courtyard watching friendly cricket action.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0100_b3fe6378.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-junior-batting',
    title: 'Junior Student Batting',
    category: 'Khayal 2K26',
    description: 'Junior student enjoying courtyard batting while classmates watch from behind.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0101_5dc2b800.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-tug-of-war',
    title: 'Sports Fest — Tug of War',
    category: 'Khayal 2K26',
    description: 'High-energy tug-of-war showdown between student teams at Khayal 2K26.',
    imageUrl: '/assets/aistudio/IMG-20260910-WA0046_28c9870e.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'khayal-brick-moment',
    title: 'Campus Fun Moment',
    category: 'Khayal 2K26',
    description: 'Playful behind-the-scenes moment captured in the campus corridor.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0098_0906c3de.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'khayal-ball-steps',
    title: 'Match Break on Campus Steps',
    category: 'Khayal 2K26',
    description: 'Student holding the match ball on the campus steps between games.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0064_1fe67003.jpg',
    objectPosition: 'top',
    span: 'standard',
  },

  /* ── DHIU Campus & Batch Memories ── */
  {
    id: 'dhiu-monsoon-collage',
    title: 'MONSOON @ DHIU',
    category: 'DHIU Campus',
    description: 'Five-frame atmospheric monsoon collage capturing rain-soaked courtyards and stormy skies across DHIU.',
    imageUrl: '/assets/aistudio/IMG-20260708-WA0000_6a94e82f.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'dhiu-afnan-class-group',
    title: 'Afnan Friends — Class Group Photo',
    category: 'DHIU Campus',
    description: 'Classmates posing together holding the framed Afnan Friends Darul Huda batch collage.',
    imageUrl: '/assets/aistudio/IMG-20260821-WA0052_fb751865.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'dhiu-afnan-frame-closeup',
    title: 'Afnan Friends — Framed Batch Collage',
    category: 'DHIU Campus',
    description: 'Close-up of the framed "Moments Never Forget — Afnan Friends, Darul Huda Islamic University" keepsake.',
    imageUrl: '/assets/aistudio/IMG-20260821-WA0042_76c0bc72.jpg',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'dhiu-candid-window',
    title: 'Quiet Reading Break by the Window',
    category: 'DHIU Campus',
    description: 'Candid campus moment inside the Darul Huda hostel corridor.',
    imageUrl: '/assets/aistudio/IMG-20260821-WA0049_14ff6b1b.jpg',
    objectPosition: 'top',
    span: 'standard',
  },
  {
    id: 'dhiu-teachers-day-poster',
    title: "Happy Teachers' Day 2026 — DHIU Poster",
    category: 'Posters & Graphics',
    description: "Commemorative Teachers' Day 2026 poster featuring Darul Huda Islamic University.",
    imageUrl: '/assets/aistudio/IMG-20260906-WA0049_e8580cbf.jpg',
    objectPosition: 'center',
    span: 'standard',
  },

  /* ── Custom Personal Logos ── */
  {
    id: 'logo-dillu-gold',
    title: 'DILLU — 3D Gold Arabic Brand Mark',
    category: 'Posters & Graphics',
    description: 'Clean watermark-free 3D metallic gold Arabic calligraphy logo design ("ديلو / DILLU") on matte black.',
    imageUrl: '/assets/aistudio/20250618_1611_Dillu_Logo_Design_simple_compose_01jy19zsdhe43b18s29getxxv7_08304780.png',
    objectPosition: 'center',
    span: 'standard',
  },
  {
    id: 'logo-dilu-minimal',
    title: 'DILU — Minimalist Arabic Wordmark',
    category: 'Posters & Graphics',
    description: 'Clean minimalist dark-brown Arabic typography logo ("ديلو / DILU") on warm cream background.',
    imageUrl: '/assets/aistudio/20250618_1609_Dillu_Arabic_Logo_simple_compose_01jy19x9g4f4ha2nbyy5ca2evz_5386116d.png',
    objectPosition: 'center',
    span: 'standard',
  },

  /* ── Existing Stage Awards & Live Sound Operations ── */
  {
    id: 'stage-award-ceremony',
    title: 'Stage Award Recognition — Darul Huda',
    category: 'Events & Activities',
    description:
      'On-stage recognition moment at Darul Huda with the Arts Runners Up rolling trophy displayed in the foreground.',
    imageUrl: '/assets/aistudio/image_0f534ac9.png',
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

  /* ── Live Web Projects ── */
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
    category: 'Projects',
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
    liveUrl: 'https://reyaz.vercel.app/',
    objectPosition: 'top',
    span: 'standard',
  },

  /* ── Creative Work, Excursion & Certificates ── */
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
    id: 'personal-beach-moment',
    title: 'Beach Excursion with Classmates',
    category: 'Personal',
    description: 'Outdoor coastal moment captured during a class outing by the sea.',
    imageUrl: '/assets/aistudio/1773730995202_ae2b707d.jpg',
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
    id: 'personal-visual-cv',
    title: 'Dilshad Ansari — Visual CV',
    category: 'Certificates',
    description:
      'Clean watermark-free HD visual CV featuring real portrait photography, education at Darul Huda Islamic University, contact details, major projects, technical skills, interests, and Imam/community goals.',
    imageUrl: null,
    objectPosition: 'top',
    span: 'standard',
  },

  /* ── Decorative Editorial Artwork ── */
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
    category: 'DHIU Campus',
    description:
      'Decorative editorial still life representing reading, Islamic history, and continuous learning.',
    imageUrl: EDITORIAL_ASSETS.editorialLibrary,
    isEditorialArtwork: true,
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
    id: 'art-islamic',
    title: 'Carved Pattern Motif',
    category: 'Creative Work',
    description: 'Abstract geometric artwork celebrating Islamic artistic heritage and precision.',
    imageUrl: EDITORIAL_ASSETS.islamicKnowledge,
    isEditorialArtwork: true,
    span: 'wide',
  },
];
