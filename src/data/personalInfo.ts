export interface LanguageEntry {
  name: string;
  /** Editable — leave empty or update when you want to display proficiency levels */
  proficiency: string;
}

export interface ProfileField {
  label: string;
  value: string;
}

export const personalInfo = {
  name: 'Dilshad Ansari',
  brandMark: 'Dilshad Ansari',
  websiteTitle: 'DILSHAD ANSARI — Personal Portfolio',
  brandMessage: 'Knowledge. Creativity. Leadership. Technology.',
  headline: 'Islamic Student | Web Developer | Digital Creator',
  tagline: 'Learning with Purpose. Creating with Passion. Growing with Knowledge.',
  institution: 'Darul Huda Islamic University (DHIU)',
  academicLevel: 'Class 12 / Senior Secondary Final Year',
  location: 'Palamu, Jharkhand, India',
  shortIntro:
    'I am Dilshad Ansari, a Class 12 / Senior Secondary student at Darul Huda Islamic University, passionate about Islamic education, Arabic, web development, AI tools, digital creativity, and transforming ideas into practical digital solutions.',
  aboutParagraphs: [
    'My name is Dilshad Ansari. I am a Class 12 / Senior Secondary student at Darul Huda Islamic University (DHIU) from Palamu, Jharkhand, India, with strong interests in Islamic education, Arabic, technology, website development, AI tools, digital creativity, and educational management systems.',
    'I enjoy exploring new technologies and transforming ideas into practical digital solutions. I have worked on websites, web applications, educational platforms, institutional portals, and management system concepts — including more than 20 website design and digital projects.',
    'My technical interests include web development, UI/UX design, website and application feature planning, admin dashboard concepts, digital reporting, prompt writing, database concepts, Microsoft Excel, Google Sheets, and AI-assisted development.',
    'Alongside my academic journey, I actively participate in institutional and class activities. I have experience in student leadership responsibilities, having served as a Mathematics and Science Manager in Anjuman-e-Huda, previously worked as a class secretary, and currently serving as a Fiqh Manager in my class.',
    'I also enjoy reading books, Urdu literature, Islamic history, and Urdu novels. For Islamic research, I prefer authentic Sunni / Ahl-e-Sunnat wa Jamaat sources — Qur’an, Hadith, Tafsir, classical Islamic books, and recognized Sunni scholars.',
    'My ambition is to become an Imam, continue gaining beneficial Islamic and technical knowledge, improve my Arabic and English communication, and serve my village and community.',
  ],
  /** Editable count displayed across the portfolio */
  projectsCountLabel: '20+',
  projectsCountDescription: 'Website Design and Digital Projects',
  /** User-selected white-turban portrait photograph */
  profilePhotoUrl: '/assets/aistudio/11766509_c44a3af3.jpg' as string | null,
  /** Curated personal photos cycled in the auto-rotating hero portrait frame */
  heroPortraitSlides: [
    {
      url: '/assets/aistudio/11766509_c44a3af3.jpg',
      alt: 'Dilshad Ansari — crisp front portrait in white turban',
      title: 'Dilshad Ansari',
      subtitle: 'Darul Huda Islamic University · Palamu',
    },
    {
      url: '/assets/aistudio/image_01349657.png',
      alt: 'Dilshad Ansari standing in full view outside the Darul Huda Islamic University office building',
      title: 'Campus Office · DHIU',
      subtitle: 'Darul Huda Islamic University',
      fitClass: 'object-contain object-center px-3 pt-2.5 pb-[68px] sm:px-4 sm:pt-3 sm:pb-[74px]',
    },
    {
      url: '/assets/aistudio/1773730995202_ae2b707d.jpg',
      alt: 'Dilshad Ansari outdoors by the beach in white kurta',
      title: 'Coastal Portrait',
      subtitle: 'Class Excursion · Darul Huda',
    },
    {
      url: '/assets/aistudio/IMG_20260319_083239_172_21b9fa83.jpg',
      alt: 'Dilshad Ansari seated outdoors at Darul Huda Islamic University campus',
      title: 'Campus Portrait',
      subtitle: 'Darul Huda Islamic University',
    },
    {
      url: '/assets/aistudio/image_0f534ac9.png',
      alt: 'Dilshad Ansari receiving stage recognition trophy at Darul Huda',
      title: 'Stage Recognition',
      subtitle: 'Arts Runners Up · Darul Huda',
      fitClass: 'object-cover object-[46%_28%] origin-[46%_34%] scale-[1.2]',
    },
    {
      url: '/assets/aistudio/IMG-20260906-WA0002_6bd8467f.jpg',
      alt: 'Dilshad Ansari operating live sound console during institutional program',
      title: 'Live Audio Operations',
      subtitle: 'Behind the Scenes · DHIU',
    },
    {
      url: '/assets/aistudio/image_1dc986b7.png',
      alt: 'NOESIS Khayal 2K26 team leadership poster featuring Dilshad Ansari as Manager',
      title: 'NOESIS · Manager',
      subtitle: 'Khayal 2K26 · Darul Huda',
      fitClass: 'object-contain object-center px-2 pt-2 pb-[68px] sm:pb-[76px]',
    },
    {
      url: '/assets/aistudio/image_5ea398dc.png',
      alt: 'Dilshad Ansari outdoor portrait standing among lush green palms',
      title: 'Outdoor Portrait',
      subtitle: 'Darul Huda Campus · DHIU',
      fitClass: 'object-cover object-[56%_22%] origin-[56%_26%] scale-[1.28]',
    },
    {
      url: '/assets/aistudio/1000070093_6b252998.jpg',
      alt: 'Dilshad Ansari close-up portrait on a scenic hill trip with green forest valley and monkey behind',
      title: 'Hill Trip Memories',
      subtitle: 'Mountain Journey · Travel',
      fitClass: 'object-cover object-[55%_25%]',
    },
    {
      url: '/assets/aistudio/1000070091_8a9b4dc3.jpg',
      alt: 'Dilshad Ansari standing along a misty green mountain road during trip',
      title: 'Mountain Road Trip',
      subtitle: 'Scenic Valley · Travel',
      fitClass: 'object-contain object-center px-2 pt-2 pb-[68px] sm:pb-[76px]',
    },
    {
      url: '/assets/aistudio/1000070090_1a2c8a1d.jpg',
      alt: 'Dilshad Ansari standing by the winding hillside road overlooking forest slopes',
      title: 'Hilltop Road Stop',
      subtitle: 'Mountain Journey · Travel',
      fitClass: 'object-contain object-center px-2 pt-2 pb-[68px] sm:pb-[76px]',
    },
    {
      url: '/assets/aistudio/1000070089_4fbac609.jpg',
      alt: 'Dilshad Ansari walking along the quiet mountain road facing misty green hills',
      title: 'Misty Valley Walk',
      subtitle: 'Into the Hills · Travel',
      fitClass: 'object-contain object-center px-2 pt-2 pb-[68px] sm:pb-[76px]',
    },
    {
      url: '/assets/aistudio/1000070112_a962fd8c.jpg',
      alt: 'Candid road trip moment with friends beside the car in the hills',
      title: 'Road Trip with Friends',
      subtitle: 'El-Recorrido · Afnan Friends',
      fitClass: 'object-cover object-top',
    },
    {
      url: '/assets/aistudio/1000070371_bc907021.jpg',
      alt: 'Dilshad Ansari and Afnan Friends kayaking together in red and blue kayaks in orange life jackets',
      title: 'El-Recorrido · Boating',
      subtitle: 'Afnan Friends · Trip',
      fitClass: 'object-cover object-[50%_58%]',
    },
    {
      url: '/assets/aistudio/1000070367_f1dd445b.jpg',
      alt: 'Smiling river kayaking selfie on calm waters during the El-Recorrido Afnan Friends trip',
      title: 'River Kayaking',
      subtitle: 'El-Recorrido · Afnan Friends',
      fitClass: 'object-cover object-[50%_52%]',
    },
    {
      url: '/assets/aistudio/1000070263_cdf97b7b.jpg',
      alt: 'Dilshad Ansari sitting on a steep rocky hill cliff with Afnan Friends beneath blue skies',
      title: 'El-Recorrido · Hill Climb',
      subtitle: 'Afnan Friends · Trip',
      fitClass: 'object-cover object-[50%_55%]',
    },
    {
      url: '/assets/aistudio/1000070373_ac6f3aa9.jpg',
      alt: 'Walking along a scenic hillside lookout walkway during the El-Recorrido Afnan Friends trip',
      title: 'El-Recorrido · Scenic Walk',
      subtitle: 'Afnan Friends · Trip',
      fitClass: 'object-cover object-center',
    },
  ] as Array<{
    url: string;
    alt: string;
    title: string;
    subtitle: string;
    fitClass?: string;
  }>,
  /** Visual CV is rendered cleanly in vector HD via DilshadCvCard (zero watermark) */
  cvUrl: 'rendered' as string | null,
  contact: {
    email: 'arzaildc@gmail.com',
    secondaryEmail: 'dil.dil.a1345@gmail.com',
    portfolioUrl: 'https://dillubhai.vercel.app/',
    phone: '+91 72096 29509',
    phoneHref: 'tel:+917209629509',
    githubUrl: 'https://github.com/134547',
    githubUsername: '134547',
    instagramHandle: '@dillu_official_87',
    instagramUrl: 'https://www.instagram.com/dillu_official_87/',
    whatsapp: {
      enabled: true,
      number: '+91 72096 29509',
      url: 'https://wa.me/917209629509' as string | null,
    },
    /** Web3Forms public access key for receiving portfolio contact messages directly in Gmail */
    web3formsAccessKey: '05e5f81c-2196-4835-a7b6-16fc42cd601f',
  },
  profileFields: [
    { label: 'Full Name', value: 'Dilshad Ansari' },
    { label: 'Current Institution', value: 'Darul Huda Islamic University (DHIU)' },
    { label: 'Academic Level', value: 'Class 12 / Senior Secondary Final Year' },
    { label: 'Location', value: 'Palamu, Jharkhand, India' },
    { label: 'Personal Portfolio', value: 'dillubhai.vercel.app' },
    { label: 'Ambition', value: 'Become an Imam & Serve My Community' },
    { label: 'Main Interests', value: 'Islamic Education, Arabic & Technology' },
    { label: 'Islamic Research Preference', value: 'Sunni / Ahl-e-Sunnat wa Jamaat Sources' },
    { label: 'Favourite Subjects', value: 'Fiqh and Information Technology' },
    { label: 'Hobbies', value: 'Reading, Research, AI & Web Development' },
  ] as ProfileField[],
  languages: [
    { name: 'English', proficiency: 'Editable' },
    { name: 'Hindi', proficiency: 'Editable' },
    { name: 'Arabic', proficiency: 'Editable' },
    { name: 'Urdu', proficiency: 'Editable' },
  ] as LanguageEntry[],
  interests: [
    {
      title: 'Islamic Education & Research',
      description:
        'Studying Qur’an, Hadith, Tafsir, and classical books from recognized Sunni / Ahl-e-Sunnat wa Jamaat sources.',
    },
    {
      title: 'Arabic & English',
      description: 'Continuously improving Arabic language understanding and English communication.',
    },
    {
      title: 'Fiqh',
      description: 'Exploring Islamic jurisprudence with scholarly discipline and purpose.',
    },
    {
      title: 'Web Development',
      description: 'Planning and designing structured websites, portals, and educational management systems.',
    },
    {
      title: 'Urdu Literature',
      description: 'Appreciating classical prose, poetry, and expressive literary traditions.',
    },
    {
      title: 'Reading & Research',
      description: 'Books, Islamic history, Urdu novels, and continuous self-directed research.',
    },
    {
      title: 'Community Service',
      description: 'Using knowledge and practical digital skills to benefit my village and society.',
    },
    {
      title: 'AI Tools & Digital Creativity',
      description: 'Exploring modern tools, prompt writing, digital design, and educational technology.',
    },
  ],
  coreValues: [
    {
      title: 'Continuous Learning',
      description: 'I believe learning should never stop. Every experience is an opportunity to grow.',
    },
    {
      title: 'Hard Work',
      description: 'I believe meaningful achievements come through dedication and consistent effort.',
    },
    {
      title: 'Creativity',
      description: 'I enjoy transforming ideas into useful and creative digital solutions.',
    },
    {
      title: 'Leadership',
      description: 'I value responsibility, teamwork, and helping others work towards common goals.',
    },
    {
      title: 'Knowledge',
      description: 'I believe knowledge is valuable when it is applied with wisdom and responsibility.',
    },
    {
      title: 'Social Contribution',
      description: 'My ambition is to use my education and abilities to contribute positively to society.',
    },
  ],
  journeyStages: [
    {
      stage: 'Early Islamic Education',
      detail: 'Studied Nazra Quran at Darul Ulum Qadriyanwari, Sayadna.',
    },
    {
      stage: 'Current Education',
      detail: 'Senior Secondary Final Year student at Darul Huda Islamic University.',
    },
    {
      stage: 'Academic Activities',
      detail: 'Participated in institutional and class responsibilities including Anjuman-e-Huda and Fiqh coordination.',
    },
    {
      stage: 'Technology Journey',
      detail: 'Learned and practiced HTML, JavaScript, Python, spreadsheets, and website development.',
    },
    {
      stage: 'Digital Projects',
      detail: 'Worked on educational portals, management systems, and creative web applications.',
    },
    {
      stage: 'Future Direction',
      detail: 'Continue higher Islamic studies toward becoming a scholar and Faqih while advancing in technology.',
    },
  ],
  vision: {
    paragraphs: [
      'My primary ambition is to become an Imam, continue gaining authentic Islamic knowledge, and deepen my understanding of Fiqh and Sunni / Ahl-e-Sunnat wa Jamaat scholarship so I can serve my village and community.',
      'Alongside my Islamic education, I want to improve my Arabic and English, develop stronger technical and web development skills, and learn more about AI and educational technology.',
      'I want to build useful websites, applications, and management platforms that help educational institutions and contribute positively to society. I also maintain an interest in higher competitive studies such as UPSC/IPS preparation.',
    ],
    goals: [
      'Become an Imam and serve my village and community.',
      'Continue gaining authentic Islamic knowledge and study Fiqh.',
      'Research from Qur’an, Hadith, Tafsir, and recognized Sunni scholars.',
      'Improve Arabic language and English communication.',
      'Develop technical skills in web development, databases, and AI.',
      'Build useful platforms that help educational institutions.',
      'Use knowledge responsibly and contribute positively to society.',
    ],
  },
};
