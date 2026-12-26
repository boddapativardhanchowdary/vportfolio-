export const PROFILE = {
  firstName: 'Vardhan',
  fullName: 'Vardhan Boddapati',
  eyebrow: 'Computer Science Undergraduate · Java Full Stack',
  subtitle: 'Java Full Stack Developer',
  location: 'Narasaraopeta, India',
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'IST',
  email: 'vardhanboddapati1662004@gmail.com',
  phone: '+91 7013269686',
  existingPortfolio: 'https://portfoliointro-vardhan.vercel.app',
  githubPortfolio: 'https://boddapativardhanchowdary.github.io/portfolio1/',
  availability: 'OPEN TO OPPORTUNITIES',
  availabilityMeta: 'REMOTE & ON-SITE · INDIA',
  summary:
    'Computer Science Engineering graduate with hands-on experience in Java Full Stack Development, Spring Boot, REST APIs, and MySQL. Experienced in building web applications using AI-powered tools like Cursor, Claude, and Google Antigravity. Cloud 101 Certified, with an interest in AI-assisted development and emerging technologies.',
  cardCaption:
    'Computer Science Engineer crafting Spring Boot backends, responsive web interfaces, and AI-assisted full-stack applications.',
  cardId: 'VB-001 / 2026',
};

export const FLIP_ROLES = [
  { label: 'Java Developer', index: '01 / 05' },
  { label: 'Full Stack Dev', index: '02 / 05' },
  { label: 'Spring Boot Dev', index: '03 / 05' },
  { label: 'Frontend Builder', index: '04 / 05' },
  { label: 'AI-Assisted Dev', index: '05 / 05' },
];

export const DOORS = [
  {
    id: 'backend',
    route: '/backend',
    navLabel: 'Java & Backend',
    plateLine1: 'JAVA & SPRING',
    plateLine2: 'BACKEND',
    color: '#1F3048',
    colorDark: '#162236',
    colorHi: '#2C4261',
    poolRgb: '56, 94, 152',
    side: 'right',
    title: 'Java & Backend',
    subtitle: 'APIS, LOGIC & ARCHITECTURE',
    items: [
      'Core Java (OOP, Collections, Exception Handling)',
      'Spring Boot & Spring MVC architecture',
      'RESTful API design & frontend integration',
      'Backend business logic & routing',
      'Postman API testing & debugging',
    ],
  },
  {
    id: 'projects',
    route: '/projects',
    navLabel: 'Projects',
    plateLine1: 'FEATURED',
    plateLine2: 'PROJECTS',
    color: '#4A3343',
    colorDark: '#362330',
    colorHi: '#614358',
    poolRgb: '142, 86, 122',
    side: 'right',
    title: 'Featured Projects',
    subtitle: 'END-TO-END APPLICATIONS',
    items: [
      'Online Medication Prescription Tracker',
      'Chatbot Song Recommendation System',
      'Spring Boot + REST API + MySQL stack',
      'Python Flask + SQLite backend workflow',
      'Team delivery across training & B.Tech',
    ],
  },
  {
    id: 'frontend',
    route: '/frontend',
    navLabel: 'Frontend & DB',
    plateLine1: 'FRONTEND &',
    plateLine2: 'DATABASES',
    color: '#6E7E68',
    colorDark: '#515E4C',
    colorHi: '#85967F',
    poolRgb: '112, 148, 96',
    side: 'left',
    title: 'Frontend & Data',
    subtitle: 'RESPONSIVE UI & SQL SCHEMAS',
    items: [
      'HTML5, CSS3 & modern JavaScript',
      'Interactive, user-friendly interfaces',
      'MySQL relational database design',
      'JDBC connectivity & SQLite storage',
      'Git, GitHub, IntelliJ, Eclipse & VS Code',
    ],
  },
  {
    id: 'credentials',
    route: '/credentials',
    navLabel: 'AI & Certs',
    plateLine1: 'AI TOOLS &',
    plateLine2: 'CERTIFICATIONS',
    color: '#9A4D2A',
    colorDark: '#72371D',
    colorHi: '#B3613B',
    poolRgb: '196, 108, 62',
    side: 'left',
    title: 'AI & Credentials',
    subtitle: 'WORKFLOW & 7 CERTIFICATIONS',
    items: [
      'Cursor, Claude & Google Antigravity',
      'AI Foundations – OpenAI',
      'Cloud 101 Certification',
      'Infosys Springboard & Board Infinity (2025)',
      'TCS iON Career Edge & Communication',
    ],
  },
];

export const SECRET_DOOR = {
  id: 'resume',
  route: '/resume',
  navLabel: 'Resume & Links',
  plateLine1: 'RESUME &',
  plateLine2: 'CONTACT',
  color: '#344146',
  colorDark: '#232D31',
  colorHi: '#485A61',
  poolRgb: '82, 118, 128',
  side: 'left',
  title: 'Resume & Links',
  subtitle: 'FULL PROFILE AT A GLANCE',
  items: [
    'B.Tech CSE · NIT Narasaraopeta (2022–2026)',
    'Magneq Software & Infosys Springboard',
    'Direct email & phone contact',
    'Existing Vercel & GitHub portfolios',
    'Print-ready structured CV sheet',
  ],
};

export const STORY_CHAPTERS = [
  {
    id: 'magneq',
    index: '01 / 05',
    year: '2026',
    range: '01/2026 — 12/2026',
    role: 'Java Full Stack Intern',
    org: 'Magneq Software · On-site',
    current: true,
    progress: 0.2,
    c1: '226, 122, 58',
    c2: '92, 132, 202',
    bullets: [
      'Developing and maintaining full-stack web applications using Java, Spring Boot, and Spring MVC.',
      'Designing responsive frontend interfaces using HTML, CSS, and JavaScript, integrating RESTful APIs with MySQL databases and backend business logic.',
      'Leveraging AI development tools (Cursor, Claude, and Google Antigravity) for code generation, debugging, problem-solving, and application development.',
    ],
  },
  {
    id: 'infosys',
    index: '02 / 05',
    year: '2025',
    range: '12/2025 — 02/2026',
    role: 'Java Full Stack Developer Intern',
    org: 'Infosys Springboard · Remote',
    current: false,
    progress: 0.4,
    c1: '226, 122, 58',
    c2: '206, 138, 150',
    bullets: [
      'Developed an Online Medication Tracking System using Java, Spring Boot, HTML, CSS, and JavaScript with Spring MVC architecture and RESTful APIs.',
      'Designed and managed MySQL database structures to store patient medication records and schedules while collaborating on program deliverables.',
      'Used AI-powered coding assistants to accelerate development, code debugging, and problem-solving.',
    ],
  },
  {
    id: 'btech',
    index: '03 / 05',
    year: '2022',
    range: '2022 — 2026',
    role: 'B.Tech in Computer Science & Engineering',
    org: 'Narasaraopeta Institute of Technology · Narasaraopeta, India',
    current: false,
    progress: 0.6,
    c1: '132, 174, 104',
    c2: '92, 132, 202',
    bullets: [
      'Built strong foundations in Core Java (OOP, Collections, Exception Handling), full-stack web development, REST APIs, and relational databases.',
      'Delivered the Chatbot Song Recommendation System (Python Flask, SQLite, HTML5, CSS3) as Final Year B.Tech Team Project.',
    ],
  },
  {
    id: 'inter',
    index: '04 / 05',
    year: '2020',
    range: '2020 — 2022',
    role: 'Intermediate',
    org: 'VIT Junior College · Narasaraopeta, India',
    current: false,
    progress: 0.8,
    c1: '178, 106, 148',
    c2: '226, 122, 58',
    bullets: [
      'Completed higher secondary education in Narasaraopeta, strengthening mathematics and analytical problem-solving skills.',
      'Prepared the academic groundwork leading into Computer Science and Engineering.',
    ],
  },
  {
    id: 'ssc',
    index: '05 / 05',
    year: '2019',
    range: '2019 — 2020',
    role: 'SSC',
    org: 'Tiny Tots High School · Narasaraopeta, India',
    current: false,
    progress: 1.0,
    c1: '226, 178, 70',
    c2: '178, 142, 132',
    bullets: [
      'Completed secondary school certificate in Narasaraopeta, India.',
      'Developed early curiosity in computers, technology, and structured learning.',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Backend',
    items: ['Java', 'Spring Boot', 'Spring MVC', 'REST APIs'],
  },
  {
    category: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'Programming',
    items: ['Core Java (OOP, Collections, Exception Handling)'],
  },
  {
    category: 'Database',
    items: ['MySQL', 'JDBC', 'SQLite'],
  },
  {
    category: 'AI Dev Tools',
    items: ['Cursor', 'Claude', 'Google Antigravity'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'Postman', 'IntelliJ IDEA / Eclipse', 'VS Code'],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'AI Foundations – OpenAI',
    issuer: 'OpenAI',
    year: 'AI',
  },
  {
    title: 'Cloud 101 Certification',
    issuer: 'Cloud Fundamentals',
    year: 'Cloud',
  },
  {
    title: 'Programming Using Java',
    issuer: 'Infosys Springboard',
    year: 'Java',
  },
  {
    title: 'Board Infinity Java Programming Certification',
    issuer: 'Board Infinity',
    year: '2025',
  },
  {
    title: 'Frontend Development & Java Full Stack',
    issuer: 'Board Infinity',
    year: '2025',
  },
  {
    title: 'TCS iON – Group Discussion & Communication Skills',
    issuer: 'TCS iON',
    year: 'Soft Skills',
  },
  {
    title: 'TCS iON Career Edge – Young Professional',
    issuer: 'TCS iON',
    year: 'Career',
  },
];

export const PROJECTS = [
  {
    id: 'med-tracker',
    title: 'Online Medication Prescription Tracker',
    tag: 'Infosys Springboard Training Project · Team Project',
    role: 'Frontend Developer & Full-Stack Contributor',
    summary:
      'A full-stack web application designed to manage and track patient medication prescriptions, schedules, and dosage records through clean frontend interfaces connected to Spring Boot REST APIs and MySQL.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Java', 'Spring Boot', 'Spring MVC', 'REST APIs', 'MySQL'],
    highlights: [
      'Designed responsive, user-friendly frontend interfaces for viewing and managing prescriptions.',
      'Connected UI workflows to Spring Boot backend endpoints via RESTful APIs.',
      'Structured MySQL database tables to persist patient medication records and schedules.',
      'Collaborated within a team environment to deliver internship project milestones.',
    ],
    mockupType: 'medtracker',
  },
  {
    id: 'song-chatbot',
    title: 'Chatbot Song Recommendation System',
    tag: 'Final Year B.Tech Project · Team Project',
    role: 'Full-Stack Team Contributor',
    summary:
      'An interactive conversational web app that recommends songs based on user queries and preferences, backed by Python Flask routing and persistent SQLite storage.',
    stack: ['Python Flask', 'SQLite', 'HTML5', 'CSS3'],
    highlights: [
      'Built request routing and conversational recommendation handling with Python Flask.',
      'Stored user inputs and song recommendation records inside SQLite.',
      'Crafted structured, accessible chat and results UI using semantic HTML5 and CSS3.',
      'Delivered as the Final Year B.Tech Computer Science team capstone.',
    ],
    mockupType: 'songbot',
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    school: 'Narasaraopeta Institute of Technology',
    period: '2022 – 2026',
    place: 'Narasaraopeta, India',
  },
  {
    degree: 'Intermediate',
    school: 'VIT Junior College',
    period: '2020 – 2022',
    place: 'Narasaraopeta, India',
  },
  {
    degree: 'SSC',
    school: 'Tiny Tots High School',
    period: '2019 – 2020',
    place: 'Narasaraopeta, India',
  },
];

export const NAV_ITEMS = [
  { label: 'Home', route: '/', num: '01' },
  { label: 'Java & Backend', route: '/backend', num: '02' },
  { label: 'Projects', route: '/projects', num: '03' },
  { label: 'Frontend & DB', route: '/frontend', num: '04' },
  { label: 'AI & Certs', route: '/credentials', num: '05' },
  { label: 'My story', route: '/#about', num: '06' },
  { label: 'Contact', route: '#contact', num: '07' },
];
