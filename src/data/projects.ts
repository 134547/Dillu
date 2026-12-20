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
      'A school and hostel management platform concept for S.V.N Gurukulam Residential School (also referenced at gurukulam.vercel.app) covering student admission, attendance, fees, parents, timetable, academic reports, and hostel management.',
    purpose:
      'To bring school and hostel administrative workflows into one clear, accessible digital platform for institutional use.',
    contribution:
      'Worked across the website’s design and development, creating a digital platform concept for school and hostel-related management.',
    highlights: [
      'Student Admission & Hostel Management',
      'Attendance, Fees & Parent Records',
      'Timetable & Academic Reports',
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
    title: 'Madarsa Gausiya Rizviya Islamnagar',
    slug: 'madarsa-gausiya-management-portal',
    categoryLabel: 'Educational Platform · Management System',
    categories: ['Educational Platforms', 'Management Systems'],
    description:
      'A madrasa website and management portal involving admission, students, attendance, fees, reports, Urdu documents, and poster generation (previously hosted at gausiya.zite.so).',
    purpose:
      'To support digital administration, Urdu documentation, and structured record organization tailored for a madrasa environment.',
    contribution:
      'Worked on the design and development of a digital management experience for Madarsa Gausiya Rizviya Islamnagar (previous link: https://gausiya.zite.so/).',
    highlights: [
      'Admission, Students & Attendance',
      'Fees Management & Reports',
      'Urdu Documents & Poster Generation',
      'Institutional Portal',
    ],
    technologies: ['Web Development', 'Digital Interface Design', 'Digital Reporting'],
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
      'ONE — Global AI Personal Assistant: a proposed AI-powered personal assistant platform focused on converting problems and goals into organized, practical actions.',
    purpose:
      'To explore bringing AI-assisted planning, research, and task organization into one clean, accessible web workspace.',
    contribution:
      'Explored the product concept and web interface for an AI-oriented personal assistant experience.',
    highlights: [
      'Proposed AI Assistant Concept',
      'Problems & Goals → Organized Actions',
      'Web Interface & Prompt Workflows',
      'AI Exploration',
    ],
    technologies: ['AI Project Exploration', 'Web Application Design', 'Prompt Writing'],
    liveUrl: 'https://one-ai.zite.so/',
    image: '/assets/aistudio/Screenshot_2026-12-19_153057_c90adb1a.png',
    galleryImages: ['/assets/aistudio/Screenshot_2026-12-19_153057_c90adb1a.png'],
    featured: true,
    motif: 'ai',
  },
  {
    id: 'ilm-dhiu-niic',
    projectNumber: '06',
    title: 'ILM App — Integrated Learning & Management',
    slug: 'ilm-dhiu-niic-program-management',
    categoryLabel: 'Educational Platform · Management System',
    categories: ['Educational Platforms', 'Management Systems'],
    description:
      'An educational management platform involving student records, classes, competitions, posters, weekly results, library resources, and administrative controls. Database direction: Google Sheets → Supabase PostgreSQL.',
    purpose:
      'To streamline coordination of student records, competitions, weekly results, library resources, and institutional admin controls.',
    contribution:
      'Structured the platform around educational workflows with a planned transition from Google Sheets to Supabase PostgreSQL.',
    highlights: [
      'Student Records & Class Organization',
      'Competitions, Posters & Weekly Results',
      'Library Resources & Admin Controls',
      'Google Sheets → Supabase PostgreSQL',
    ],
    technologies: ['Educational Platform', 'Google Sheets', 'Supabase PostgreSQL (Direction)'],
    liveUrl: null,
    image: '/assets/aistudio/Screenshot_2026-12-19_152859_f9e8071a.png',
    galleryImages: ['/assets/aistudio/Screenshot_2026-12-19_152859_f9e8071a.png'],
    featured: true,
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
  {
    id: 'dhiu-travel-system',
    projectNumber: '09',
    title: 'DHIU Student Travel Management System',
    slug: 'dhiu-student-travel-management-system',
    categoryLabel: 'Project Concept · Management System',
    categories: ['Management Systems', 'Educational Platforms'],
    description:
      'A student journey and transport management platform concept featuring ticket PDF extraction, train information, student records, expenses, and accounting.',
    purpose:
      'To simplify institutional group travel coordination, ticket tracking, and transparent expense records for students.',
    contribution:
      'Planned the feature concept, workflow structure, and data organization for student travel administration (project concept — not yet publicly deployed).',
    highlights: [
      'Ticket PDF Extraction Concept',
      'Train Information & Schedules',
      'Student Travel Records',
      'Expenses & Basic Accounting',
    ],
    technologies: ['Project Planning', 'Workflow Design', 'Database Concepts'],
    liveUrl: null,
    image: null,
    galleryImages: [],
    featured: false,
    motif: 'program',
  },
  {
    id: 'competition-management-system',
    projectNumber: '10',
    title: 'Competition Management System',
    slug: 'competition-management-system',
    categoryLabel: 'Project Concept · Management System',
    categories: ['Management Systems', 'Educational Platforms'],
    description:
      'A flexible institutional competition platform concept built around rounds, participants, coordinators, manual marks entry, and live leaderboards.',
    purpose:
      'To reduce manual errors and organize multi-round student competitions with transparent scoring and real-time standings.',
    contribution:
      'Designed the system concept covering coordinator roles, round setup, manual marking workflows, and leaderboard views (project concept).',
    highlights: [
      'Rounds & Participant Management',
      'Coordinator Role Workflows',
      'Manual Marks Entry',
      'Live Leaderboards Concept',
    ],
    technologies: ['Application Feature Planning', 'Admin Dashboard Concepts', 'Leaderboard Logic'],
    liveUrl: null,
    image: null,
    galleryImages: [],
    featured: false,
    motif: 'portal',
  },
  {
    id: 'dhiu-senior-secondary-marksheet',
    projectNumber: '11',
    title: 'DHIU Senior Secondary Marksheet',
    slug: 'dhiu-senior-secondary-marksheet',
    categoryLabel: 'Google Sheets System · Academic Tool',
    categories: ['Educational Platforms', 'Management Systems'],
    description:
      'A Google Sheets-based academic marksheet tool featuring student lookup, subject marks, grades, ranks, percentage, pass/fail status, and PDF printing.',
    purpose:
      'To generate accurate, printable student marksheets quickly using structured spreadsheet formulas and clean lookup templates.',
    contribution:
      'Built the spreadsheet concept with automated calculations, student record lookup, and print-ready PDF formatting.',
    highlights: [
      'Student Lookup & Subject Marks',
      'Automatic Grades, Ranks & Percentage',
      'Pass / Fail Calculation',
      'PDF Marksheet Printing',
    ],
    technologies: ['Google Sheets', 'Microsoft Excel', 'Digital Reporting'],
    liveUrl: null,
    image: null,
    galleryImages: [],
    featured: false,
    motif: 'school',
  },
];
