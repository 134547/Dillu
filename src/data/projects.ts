export type ProjectCategory =
  | 'Educational Platforms'
  | 'Management Systems'
  | 'Web Applications'
  | 'AI Projects'
  | 'Creative Projects';

export interface ProjectItem {
  id: string;
  projectNumber: string;
  title: string;
  slug: string;
  categoryLabel: string;
  categories: ProjectCategory[];
  description: string;
  purpose: string;
  contribution: string;
  highlights: string[];
  /** Only confirmed technologies — leave empty where not specifically confirmed */
  technologies: string[];
  /** Real live URL if supplied; null if no public URL exists */
  liveUrl: string | null;
  /** Optional real screenshot path — null renders an honest editorial screenshot placeholder frame */
  image: string | null;
  galleryImages: string[];
  featured: boolean;
  /** Tone variant for distinct editorial preview frames */
  motif: 'school' | 'madrasa' | 'video' | 'chat' | 'ai' | 'program' | 'portal';
}

export const PROJECT_FILTERS = [
  'All Projects',
  'Educational Platforms',
  'Management Systems',
  'Web Applications',
  'AI Projects',
  'Creative Projects',
] as const;

export type ProjectFilterOption = (typeof PROJECT_FILTERS)[number];

export const projects: ProjectItem[] = [
  {
    id: 'svn-gurukulam',
    projectNumber: '01',
    title: 'S.V.N Gurukulam School Management',
    slug: 'svn-gurukulam-school-management',
    categoryLabel: 'Educational Platform · Management System',
    categories: ['Educational Platforms', 'Management Systems'],
    description:
      'A school and hostel management platform designed to support educational administration, student information, academic activities, and institutional management.',
    purpose:
      'To bring school and hostel administrative workflows into one clear, accessible digital platform for institutional use.',
    contribution:
      'Worked across the website’s design and development, creating a digital platform for school and hostel-related management.',
    highlights: [
      'School Management',
      'Hostel Management',
      'Student Information',
      'Educational Administration',
      'Digital Management Interface',
    ],
    technologies: ['Web Development', 'UI Design', 'Educational Platform'],
    liveUrl: 'https://svngurukulam.vercel.app/',
    image: '/assets/aistudio/Screenshot_2026-12-19_073707_b20eda78.png',
    galleryImages: ['/assets/aistudio/Screenshot_2026-12-19_073707_b20eda78.png'],
    featured: true,
    motif: 'school',
  },
  {
    id: 'madarsa-gausiya',
    projectNumber: '02',
    title: 'Madarsa Gausiya Management Portal',
    slug: 'madarsa-gausiya-management-portal',
    categoryLabel: 'Educational Platform · Management System',
    categories: ['Educational Platforms', 'Management Systems'],
    description:
      'An institutional management portal designed to organize madrasa-related information and educational activities.',
    purpose:
      'To support digital administration and structured record organization tailored for a madrasa environment.',
    contribution:
      'Worked on the design and development of a digital management experience for an educational institution.',
    highlights: [
      'Educational Management',
      'Student Information',
      'Institutional Portal',
      'Digital Administration',
    ],
    technologies: ['Web Development', 'Digital Interface Design'],
    liveUrl: 'https://gausiya-madarsa.vercel.app/',
    image: '/assets/aistudio/Screenshot_2026-12-19_073816_680187a6.png',
    galleryImages: ['/assets/aistudio/Screenshot_2026-12-19_073816_680187a6.png'],
    featured: true,
    motif: 'madrasa',
  },
  {
    id: 'vid-tube',
    projectNumber: '03',
    title: 'Vid-Tube',
    slug: 'vid-tube',
    categoryLabel: 'Web Application · Creative Project',
    categories: ['Web Applications', 'Creative Projects'],
    description:
      'A self-created video platform inspired by modern video-sharing website experiences.',
    purpose:
      'To explore video-browsing interface design and build an engaging content-focused web application.',
    contribution:
      'Explored the design and development of a video-focused web application with a familiar content-browsing experience.',
    highlights: [
      'Video Platform Concept',
      'Web Interface',
      'Content Browsing',
      'Digital Application Design',
    ],
    technologies: ['Web Application Design', 'Digital Platform Concepts'],
    liveUrl: 'https://vid-tube.zite.so/',
    image: '/assets/aistudio/Screenshot_2026-12-19_152820_65d9c757.png',
    galleryImages: ['/assets/aistudio/Screenshot_2026-12-19_152820_65d9c757.png'],
    featured: true,
    motif: 'video',
  },
  {
    id: 'bol-lo',
    projectNumber: '04',
    title: 'Bol-Lo',
    slug: 'bol-lo',
    categoryLabel: 'Web Application',
    categories: ['Web Applications'],
    description:
      'A personal chatting web application project focused on communication and interactive web experiences.',
    purpose:
      'To design and explore a straightforward, engaging communication interface on the web.',
    contribution:
      'Worked on a web application concept focused on a simple and engaging communication interface.',
    highlights: [
      'Chat Application Concept',
      'Communication Interface',
      'Web Application Design',
      'Interactive User Experience',
    ],
    technologies: ['Web Application', 'Interface Design'],
    liveUrl: 'https://bol-lo.zite.so/',
    image: '/assets/aistudio/Screenshot_2026-12-19_152844_13f7c342.png',
    galleryImages: ['/assets/aistudio/Screenshot_2026-12-19_152844_13f7c342.png'],
    featured: true,
    motif: 'chat',
  },
  {
    id: 'one-ai',
    projectNumber: '05',
    title: 'One AI',
    slug: 'one-ai',
    categoryLabel: 'AI Project · Web Application',
    categories: ['AI Projects', 'Web Applications'],
    description:
      'An AI-focused web project exploring the integration of artificial intelligence into a web-based experience.',
    purpose:
      'To experiment with presenting AI-assisted tools inside a clean, accessible web interface.',
    contribution:
      'Explored an AI-oriented digital project through web design and creative development.',
    highlights: [
      'AI Project Concept',
      'Web Interface',
      'Digital Innovation',
      'AI Exploration',
    ],
    technologies: ['AI Project Exploration', 'Web Application Design'],
    liveUrl: 'https://one-ai.zite.so/',
    image: '/assets/aistudio/Screenshot_2026-12-19_153057_c90adb1a.png',
    galleryImages: ['/assets/aistudio/Screenshot_2026-12-19_153057_c90adb1a.png'],
    featured: true,
    motif: 'ai',
  },
  {
    id: 'ilm-dhiu-niic',
    projectNumber: '06',
    title: 'ILM / DHIU NIIC Program Management',
    slug: 'ilm-dhiu-niic-program-management',
    categoryLabel: 'Educational Platform · Program Management',
    categories: ['Educational Platforms', 'Management Systems'],
    description:
      'An educational and institutional program-management project focused on organizing activities, participants, competitions, and related information.',
    purpose:
      'To streamline coordination of institutional events, student participation, and competition records.',
    contribution:
      'Structured the project concept around institutional program workflows and participant organization.',
    highlights: [
      'Program Management',
      'Competition Management',
      'Participant Information',
      'Institutional Activities',
      'Educational Organization',
    ],
    technologies: ['Educational Platform Concepts'],
    liveUrl: null,
    image: '/assets/aistudio/Screenshot_2026-12-19_152859_f9e8071a.png',
    galleryImages: ['/assets/aistudio/Screenshot_2026-12-19_152859_f9e8071a.png'],
    featured: false,
    motif: 'program',
  },
  {
    id: 'afnan-friends-dhiu-niics',
    projectNumber: '07',
    title: 'Afnan Friends — 23rd Batch of DHIU NIICS',
    slug: 'afnan-friends-23rd-batch-dhiu-niics',
    categoryLabel: 'Educational Platform · Education ERP',
    categories: ['Educational Platforms', 'Management Systems'],
    description:
      'An all-in-one Education ERP and batch portal built for Afnan Friends (23rd Batch of DHIU NIICS) to manage students, teachers, attendance, exams, fees, library, transport, hostel, and chat in one real-time dashboard.',
    purpose:
      'To give the batch and institute a centralized operating system for everyday academic records, communication, and administration.',
    contribution:
      'Designed and built the Afnan Portal Education ERP interface with sign-in support via username/email, Google, and GitHub.',
    highlights: [
      'Student & Teacher Management',
      'Attendance & Exam Records',
      'Fees, Library & Transport',
      'Hostel & Real-Time Chat',
      'Google & GitHub Sign-In',
    ],
    technologies: ['Web Application', 'Education ERP Design', 'Authentication UI'],
    liveUrl: null,
    image: '/assets/aistudio/Screenshot_2026-12-19_153506_e79f6419.png',
    galleryImages: ['/assets/aistudio/Screenshot_2026-12-19_153506_e79f6419.png'],
    featured: true,
    motif: 'portal',
  },
  {
    id: 'reyaz-shopping-center',
    projectNumber: '08',
    title: 'Reyaz Shopping Center',
    slug: 'reyaz-shopping-center',
    categoryLabel: 'E-Commerce · Shopping Website',
    categories: ['Web Applications', 'Creative Projects'],
    description:
      'A fashion and retail e-commerce website designed for Reyaz Shopping Center in Horanda Alias Ramgarh (822110), Palamu — showcasing Men, Women, Kids, and Traditional Wear collections with Free Cash on Delivery.',
    purpose:
      'To bring a local clothing store online with clear category browsing, product search, wishlist/cart experience, and direct WhatsApp customer support.',
    contribution:
      'Designed the storefront UI, navigation categories, promotional hero banner, featured products grid, and WhatsApp support flow.',
    highlights: [
      'Men, Women, Kids & Traditional Wear',
      'Product Search, Wishlist & Cart',
      'New Arrivals & Offers Section',
      'Free Cash on Delivery (Palamu)',
      'Integrated WhatsApp Support',
    ],
    technologies: ['E-Commerce Design', 'Web Development', 'Responsive Storefront UI'],
    liveUrl: 'https://reyaz.vercel.app/',
    image: '/assets/aistudio/Screenshot_2026-12-19_153743_b06d198e.png',
    galleryImages: ['/assets/aistudio/Screenshot_2026-12-19_153743_b06d198e.png'],
    featured: true,
    motif: 'school',
  },
];
