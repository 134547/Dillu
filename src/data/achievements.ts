export type CertificateCategory =
  | 'All'
  | 'Academic Awards'
  | 'Leadership Awards'
  | 'Competition Certificates'
  | 'Participation Certificates'
  | 'Other Recognition';

export interface AwardItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<CertificateCategory, 'All'>;
  description: string;
  /** Optional — fill in only when verified details are available */
  issuer: string | null;
  date: string | null;
  /** Optional — supply your uploaded certificate image path when ready */
  certificateImage: string | null;
}

export const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  'All',
  'Academic Awards',
  'Leadership Awards',
  'Competition Certificates',
  'Participation Certificates',
  'Other Recognition',
];

export const awards: AwardItem[] = [
  {
    id: 'team-leader-award',
    number: '01',
    title: 'Team Leader Award',
    category: 'Leadership Awards',
    description:
      'Recognized for team leadership and participation in leadership-related activities.',
    issuer: null,
    date: null,
    certificateImage: null,
  },
  {
    id: 'best-leader-award',
    number: '02',
    title: 'Best Leader Award',
    category: 'Leadership Awards',
    description: 'An achievement recognizing leadership and responsibility.',
    issuer: null,
    date: null,
    certificateImage: null,
  },
  {
    id: 'best-reader-award',
    number: '03',
    title: 'Best Reader of the Month Award',
    category: 'Academic Awards',
    description:
      'An academic recognition reflecting my interest in reading, learning, and developing knowledge.',
    issuer: null,
    date: null,
    certificateImage: null,
  },
];

export const competitionsParticipation = [
  {
    title: 'Debate Competitions',
    description:
      'Participated in debate-related activities and opportunities to express ideas and develop communication skills.',
  },
  {
    title: 'Speech Competitions',
    description:
      'Participated in speech activities focused on speaking and presenting ideas.',
  },
  {
    title: 'Writing Competitions',
    description:
      'Participated in writing-related competitions and creative academic activities.',
  },
  {
    title: 'Reading Activities',
    description:
      'Participated in reading activities and developed an interest in literature and knowledge.',
  },
  {
    title: 'Institutional Programs',
    description: 'Participated in academic and institutional programs.',
  },
];

export const achievementTimeline = [
  {
    title: 'Best Reader Award',
    detail: 'Academic recognition for reading activities and curiosity.',
  },
  {
    title: 'Team Leader Award',
    detail: 'Recognition for team leadership and collaborative responsibility.',
  },
  {
    title: 'Best Leader Award',
    detail: 'Recognition for leadership and stewardship in activities.',
  },
  {
    title: 'Debate, Speech and Writing Participation',
    detail: 'Active involvement across academic and expressive competitions.',
  },
  {
    title: 'Institutional and Academic Activities',
    detail: 'Ongoing participation in class and university-level initiatives.',
  },
];
