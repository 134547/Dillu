export interface SkillItem {
  name: string;
  description: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  highlight?: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    shortDescription: 'Websites, responsive layouts, and educational platforms.',
    description:
      'I enjoy designing and developing websites, creating digital platforms, and working on user-friendly web experiences.',
    highlight: 'My Main Interest',
    items: [
      {
        name: 'Website Design',
        description: 'Structuring layouts, visual rhythm, and readable web experiences.',
      },
      {
        name: 'Web Development',
        description: 'Building educational portals, management platforms, and creative web apps.',
      },
      {
        name: 'HTML',
        description: 'Semantic markup and accessible document structure for the web.',
      },
      {
        name: 'JavaScript',
        description: 'Adding interactivity, client-side logic, and dynamic user interfaces.',
      },
      {
        name: 'Responsive Design',
        description: 'Adapting layouts cleanly across desktop, tablet, and mobile screens.',
      },
      {
        name: 'UI/UX Design',
        description: 'Designing clear navigation flows and uncluttered interfaces.',
      },
      {
        name: 'Website & Feature Planning',
        description: 'Planning page structures, user roles, workflows, and practical feature sets.',
        note: 'Practical focus',
      },
      {
        name: 'Admin Dashboard Concepts',
        description: 'Structuring management panels for records, attendance, fees, and reports.',
        note: 'Conceptual & learning',
      },
      {
        name: 'Educational Technology',
        description: 'Applying web tools and digital workflows to support schools and madrasas.',
      },
    ],
  },
  {
    id: 'programming',
    title: 'Programming & Coding',
    shortDescription: 'HTML, JavaScript, and Python fundamentals.',
    description:
      'I explore programming languages and use coding knowledge to understand how digital applications and websites work.',
    items: [
      {
        name: 'HTML',
        description: 'Markup foundation practiced through personal projects and online learning.',
        note: 'Practical use',
      },
      {
        name: 'JavaScript',
        description: 'Scripting for interactive web interfaces and dynamic functionality.',
        note: 'Learning & practical use',
      },
      {
        name: 'Python',
        description: 'General-purpose programming concepts explored via SoloLearn and practice.',
        note: 'Learning & exploration',
      },
    ],
  },
  {
    id: 'database-backend',
    title: 'Database & Backend Concepts',
    shortDescription: 'Data organization, backend logic, and integration concepts.',
    description:
      'I am interested in managing data and understanding how websites connect with databases and backend systems.',
    items: [
      {
        name: 'Database Concepts',
        description: 'Structuring records logically for school and institutional portals.',
        note: 'Conceptual interest',
      },
      {
        name: 'Backend Development Concepts',
        description: 'Understanding how applications handle requests, storage, and workflows.',
        note: 'Learning',
      },
      {
        name: 'Data Management',
        description: 'Organizing student, program, and competition information cleanly.',
      },
      {
        name: 'Database Integration',
        description: 'Exploring how modern web apps connect interfaces with persistent data.',
        note: 'Learning',
      },
      {
        name: 'Information Organization',
        description: 'Turning institutional requirements into clear, manageable structures.',
      },
      {
        name: 'Supabase & PostgreSQL',
        description: 'Exploring relational database schemas, migration directions, and cloud backends.',
        note: 'Explored / learning',
      },
      {
        name: 'API Integrations & Auth',
        description: 'Understanding authentication flows, environment variables, and external APIs.',
        note: 'Explored / learning',
      },
      {
        name: 'SMS Gateways & DLT',
        description: 'Explored Twilio, MSG91, and DLT registration concepts for notifications.',
        note: 'Explored / learning',
      },
      {
        name: 'Security & Encryption Basics',
        description: 'Learning data encryption, backend configuration, and safe key handling.',
        note: 'Explored / learning',
      },
    ],
  },
  {
    id: 'productivity',
    title: 'Productivity & Office Tools',
    shortDescription: 'Microsoft Excel, Google Sheets, and spreadsheet workflows.',
    description:
      'I enjoy working with spreadsheets and organizing information for educational and management-related projects.',
    items: [
      {
        name: 'Microsoft Excel',
        description: 'Spreadsheet projects, formulas, functions, reports, and marksheet layouts.',
      },
      {
        name: 'Google Sheets',
        description: 'Collaborative record management, formulas, and structured data tracking.',
      },
      {
        name: 'Spreadsheet Projects',
        description: 'Building structured sheets for educational and organizational workflows.',
      },
      {
        name: 'Data Organization',
        description: 'Maintaining clean tables, summaries, and readable record sheets.',
      },
      {
        name: 'Digital Reporting',
        description: 'Designing marksheets, lookup summaries, and printable PDF report layouts.',
      },
    ],
  },
  {
    id: 'creative-design',
    title: 'Graphic & Creative Design',
    shortDescription: 'Posters, digital content, video editing, and creative layouts.',
    description:
      'I enjoy creating attractive digital designs and visual content for educational, institutional, and creative purposes.',
    items: [
      {
        name: 'Graphic Design',
        description: 'Visual compositions for institutional and digital communication.',
      },
      {
        name: 'Poster Design',
        description: 'Event posters, announcements, and educational visual materials.',
      },
      {
        name: 'Digital Content Creation',
        description: 'Crafting engaging visual and web-based content from scratch.',
      },
      {
        name: 'Video Editing',
        description: 'Editing digital media projects and educational video content.',
      },
      {
        name: 'UI Design',
        description: 'Clean visual hierarchy for websites and web applications.',
      },
      {
        name: 'Creative Layouts',
        description: 'Balancing typography, spacing, and imagery for clarity.',
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI Tools & Prompt Engineering',
    shortDescription: 'Exploring modern AI platforms and structured prompting.',
    description:
      'I enjoy exploring AI-powered tools and using well-structured prompts to generate ideas, improve workflows, and support digital projects.',
    highlight: 'Particular Interest: Prompt Engineering',
    items: [
      {
        name: 'AI Prompt Writing',
        description: 'Crafting clear, goal-oriented instructions for AI-assisted workflows.',
      },
      {
        name: 'Structured Instructions',
        description: 'Organizing requirements, design systems, and constraints logically.',
      },
      {
        name: 'Website Generation Prompts',
        description: 'Designing detailed specifications to prototype educational and portfolio sites.',
      },
      {
        name: 'Creative Design Prompts',
        description: 'Developing visual concepts and layout direction with AI assistance.',
      },
      {
        name: 'AI-Assisted Project Planning',
        description: 'Accelerating research, structure, and iteration responsibly.',
      },
    ],
  },
];

export const aiTools = [
  {
    name: 'ChatGPT',
    role: 'Exploration & workflow assistance',
    description: 'Used for brainstorming ideas, refining text, and structured problem solving.',
  },
  {
    name: 'Google Gemini',
    role: 'Research & ideation',
    description: 'Used to explore concepts, organize notes, and accelerate digital learning.',
  },
  {
    name: 'Grok',
    role: 'AI exploration',
    description: 'Explored alongside other AI tools to compare responses and perspectives.',
  },
  {
    name: 'Google AI Studio',
    role: 'Prototyping & prompting',
    description: 'Used for experimenting with structured prompts and web application ideas.',
  },
];

export const personalSkills = [
  'Leadership',
  'Team Coordination',
  'Teaching and Training',
  'Program Organization',
  'Communication',
  'Creative Problem Solving',
  'Continuous Learning',
  'Responsibility',
];

export const learningApproach = [
  {
    step: '01',
    title: 'Explore',
    description: 'Discover new technologies, concepts, and practical ideas.',
  },
  {
    step: '02',
    title: 'Learn',
    description: 'Understand core principles and develop authentic knowledge.',
  },
  {
    step: '03',
    title: 'Practice',
    description: 'Apply learning directly through real projects and experiments.',
  },
  {
    step: '04',
    title: 'Improve',
    description: 'Review completed work carefully and keep refining skills.',
  },
];

export const futureSkills = [
  'Advanced JavaScript & React',
  'Advanced Python',
  'Supabase & PostgreSQL',
  'Vercel & Google Cloud Run',
  'imgbb & Media Workflows',
  'API Integrations & Authentication',
  'Backend Configuration & Encryption',
  'AI Integration & Prompt Engineering',
  'Advanced UI/UX Design',
];

export const spreadsheetTools = [
  {
    name: 'Microsoft Excel',
    points: [
      'Spreadsheet Projects',
      'Formulas and Functions',
      'Data Organization',
      'Reports and Marksheet Projects',
    ],
  },
  {
    name: 'Google Sheets',
    points: [
      'Spreadsheet Management',
      'Formulas',
      'Data Organization',
      'Educational Record Management',
    ],
  },
];
