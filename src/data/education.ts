export interface EducationEntry {
  id: string;
  stageLabel: string;
  institution: string;
  level: string;
  /** Optional — leave null unless a verified date is added */
  dateRange: string | null;
  description: string;
  highlights: string[];
  url?: string;
}

export const currentEducation = {
  institution: 'Darul Huda Islamic University (DHIU)',
  level: 'Senior Secondary Final Year',
  favouriteSubjects: ['Fiqh', 'Information Technology'],
  activities: [
    'Institutional academic activities',
    'Class responsibilities',
    'Participation in educational programs',
    'Academic and extracurricular learning',
  ],
  leadershipRoles: [
    'Mathematics & Science Manager — Anjuman-e-Huda',
    'Fiqh Manager — Current Class',
    'Former Class Secretary — Senior Secondary First Year',
  ],
};

export const previousEducation = {
  institution: 'Darul Ulum Qadriyanwari, Sayadna',
  focus: 'Studied Nazra Quran',
  description:
    'My early educational journey included Quranic learning, which became an important foundation for my continued Islamic education.',
};

export const onlineLearning = {
  platform: 'SoloLearn',
  url: 'https://www.sololearn.com/',
  topics: ['HTML', 'Python'],
  description:
    'I also explore online learning platforms to improve my technical knowledge and develop practical programming skills.',
};

export const favouriteSubjects = [
  {
    id: 'fiqh',
    title: 'Fiqh',
    description:
      'Fiqh is one of my favourite subjects. I am interested in developing a deeper understanding of Islamic jurisprudence and continuing my studies in this field.',
  },
  {
    id: 'it',
    title: 'Information Technology',
    description:
      'Information Technology interests me because it connects creativity, problem-solving, programming, and practical digital development.',
  },
];

export const learningInterests = [
  'Islamic Sciences',
  'Fiqh',
  'Arabic Studies',
  'Web Development',
  'Programming',
  'Artificial Intelligence',
  'Database Concepts',
  'Digital Design',
];

export const educationalGoals = [
  'Complete my current Senior Secondary education.',
  'Continue higher Islamic education.',
  'Deepen my understanding of Fiqh.',
  'Work towards becoming an Islamic scholar and Faqih.',
  'Continue developing web development and programming skills.',
  'Explore further academic opportunities, including my interest in UPSC/IPS preparation.',
];

export const educationTimeline: EducationEntry[] = [
  {
    id: 'sayadna',
    stageLabel: 'Previous Islamic Education',
    institution: 'Darul Ulum Qadriyanwari, Sayadna',
    level: 'Nazra Quran',
    dateRange: null,
    description:
      'Completed foundational Quranic reading studies, forming the basis of my ongoing Islamic educational journey.',
    highlights: ['Nazra Quran', 'Early Islamic Foundation'],
  },
  {
    id: 'dhiu',
    stageLabel: 'Current Education',
    institution: 'Darul Huda Islamic University (DHIU)',
    level: 'Senior Secondary Final Year',
    dateRange: null,
    description:
      'Pursuing Senior Secondary studies with strong focus on Fiqh and Information Technology alongside active class and institutional responsibilities.',
    highlights: [
      'Fiqh Manager (Current Class)',
      'Mathematics & Science Manager (Anjuman-e-Huda)',
      'Former Class Secretary (Senior Secondary First Year)',
    ],
  },
  {
    id: 'sololearn',
    stageLabel: 'Technical Learning',
    institution: 'SoloLearn',
    level: 'Self-paced online study',
    dateRange: null,
    description:
      'Exploring foundational programming and markup concepts online to strengthen practical web development knowledge.',
    highlights: ['HTML', 'Python'],
    url: 'https://www.sololearn.com/',
  },
  {
    id: 'future',
    stageLabel: 'Future Goals',
    institution: 'Higher Studies & Ambitions',
    level: 'Ongoing direction',
    dateRange: null,
    description:
      'Aiming for deeper study in Islamic jurisprudence and higher Islamic scholarship while advancing technical skills and exploring UPSC/IPS preparation.',
    highlights: ['Islamic Scholarship & Fiqh', 'Web & AI Learning', 'Competitive Studies Interest'],
  },
];
