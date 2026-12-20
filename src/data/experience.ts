export interface LeadershipRole {
  id: string;
  role: string;
  organization: string;
  status: string;
  description: string;
  responsibilities: string[];
}

export const leadershipRoles: LeadershipRole[] = [
  {
    id: 'fiqh-manager',
    role: 'Fiqh Manager',
    organization: 'Current Class, Darul Huda Islamic University',
    status: 'Current Role',
    description:
      'Currently serving as Fiqh Manager, supporting class-related academic and organizational activities.',
    responsibilities: [
      'Fiqh-related academic coordination',
      'Class participation',
      'Responsibility management',
      'Academic support',
    ],
  },
  {
    id: 'math-science-manager',
    role: 'Mathematics & Science Manager',
    organization: 'Anjuman-e-Huda, Darul Huda Islamic University',
    status: 'Institutional Role',
    description:
      'Served as Mathematics and Science Manager in Anjuman-e-Huda, contributing to academic and organizational activities.',
    responsibilities: [
      'Mathematics-related activities',
      'Science-related activities',
      'Academic coordination',
      'Institutional participation',
    ],
  },
  {
    id: 'class-secretary',
    role: 'Class Secretary',
    organization: 'Senior Secondary First Year, DHIU',
    status: 'Previous Role',
    description:
      'Previously served as class secretary, taking part in class coordination and responsibilities.',
    responsibilities: [
      'Class coordination',
      'Communication',
      'Organizational support',
      'Class-related activities',
    ],
  },
];

export const experienceCategories = [
  {
    id: 'teaching',
    title: 'Teaching and Training',
    description:
      'Participated in teaching and training activities, sharing knowledge and helping others learn.',
    items: ['Teaching Activities', 'Training Participation', 'Knowledge Sharing', 'Learning Support'],
  },
  {
    id: 'team-leadership',
    title: 'Team Leadership',
    description:
      'Value teamwork, coordination, communication, and shared responsibility in group initiatives.',
    items: [
      'Team Coordination',
      'Leadership',
      'Responsibility',
      'Communication',
      'Collaboration',
      'Problem Solving',
    ],
  },
  {
    id: 'program-org',
    title: 'Program Organization & Events',
    description:
      'Participated in events, competitions, and institutional programs, gaining coordination experience.',
    items: [
      'Debate Competitions',
      'Speech Competitions',
      'Writing Competitions',
      'Academic Programs',
      'Institutional Events',
      'Program Organization',
    ],
  },
  {
    id: 'volunteering',
    title: 'Volunteer & Social Activities',
    description:
      'Participated in volunteer and social activities, valuing responsibility and positive contribution.',
    items: [
      'Volunteer Activities',
      'Social Participation',
      'Team Support',
      'Community Contribution',
    ],
  },
];

export const skillsThroughExperience = [
  {
    title: 'Leadership',
    description: 'Taking responsibility and contributing towards shared goals.',
  },
  {
    title: 'Communication',
    description: 'Participating in academic and organizational interactions.',
  },
  {
    title: 'Teamwork',
    description: 'Working with others and supporting collective activities.',
  },
  {
    title: 'Organization',
    description: 'Understanding the importance of coordination and planning.',
  },
  {
    title: 'Responsibility',
    description: 'Managing assigned duties with care and commitment.',
  },
  {
    title: 'Continuous Improvement',
    description: 'Learning from experiences and developing better approaches.',
  },
];
