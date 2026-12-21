export const PROFILE = {
  name: 'Krishna Bhandari',
  initials: 'k.',
  role: 'Full-Stack Developer',
  email: 'krishna613460@gmail.com',
  phone: '+977 9861544600',
  location: 'Kathmandu, Nepal',
  availability: 'Available remotely',
  statusBadge: 'OPEN TO OPPORTUNITIES',
  github: 'https://github.com/DreaminProjects',
  githubArchive: 'https://github.com/krishnaher0',
  linkedin: 'https://www.linkedin.com/in/krishna-bhandari-365748427/',
};

export const MASCOT_QUIPS = [
  'A little curious. A lot to build.',
  'Hey, nice to meet you! ✦',
  'Good ideas start with a hello.',
  'Live the present. Build what’s next.',
];

export const PROJECTS = [
  {
    id: 'project-erp',
    num: '01',
    eyebrow: '01 / BUSINESS SYSTEMS',
    title: 'ProjectERP',
    description:
      'Connecting accounting, inventory and manufacturing in a Nepal-focused business platform.',
    tags: ['React', 'NestJS', 'PostgreSQL'],
    bgVar: 'var(--sage)',
    artType: 'erp',
    modalTagline: 'Less busywork. Better business.',
    problem:
      'Growing furniture and hardware businesses often run accounting ledgers, warehouse stock, and shop-floor manufacturing in disconnected spreadsheets — creating blind spots and slow reconciliation.',
    approach:
      'Architected a multi-tenant ERP platform using React, a TypeScript API gateway, PostgreSQL domain services, and Docker Compose dev setup so finance, inventory, and production share one source of truth.',
    inside: [
      'Unified overview across Accounting, Inventory & Manufacturing',
      'Multi-tenant domain separation with PostgreSQL',
      'Documented architecture & transparent production-readiness notes',
    ],
    links: [
      { label: 'Explore repository', url: 'https://github.com/DreaminProjects/ProjectERP' },
    ],
  },
  {
    id: 'production-management',
    num: '02',
    eyebrow: '02 / SALESFORCE · FELLOWSHIP',
    title: 'Production Management',
    description:
      'An end-to-end system bringing the workflows of film production into one connected place.',
    tags: ['Salesforce', 'Workflow Design', 'CRM'],
    bgVar: 'var(--peach)',
    artType: 'production',
    modalTagline: 'From first idea to final frame.',
    problem:
      'Film production involves dozens of moving parts — pre-production planning, crew coordination, approvals, and post-production tracking — that easily fragment across spreadsheets and chats.',
    approach:
      'Built during my completed fellowship at Cloudmandap Pvt. Ltd. with Salesforce as the core domain, modeling custom objects and automated workflows from planning through final delivery.',
    inside: [
      'Connected Plan → Produce → Deliver lifecycle stages',
      'Automated Salesforce approval & status workflows',
      'Centralized crew, schedule, and production tracking',
    ],
    links: [],
  },
  {
    id: 'vedlingua',
    num: '03',
    eyebrow: '03 / FULL-STACK · EDUCATION',
    title: 'VedLingua',
    description:
      'A language-learning platform making Sanskrit and Newari learning structured and approachable.',
    tags: ['React', 'Node.js', 'MongoDB'],
    bgVar: 'var(--lavender)',
    artType: 'vedlingua',
    modalTagline: 'Old languages. New possibilities.',
    problem:
      'Heritage languages like Sanskrit and Newari lack modern, interactive web platforms with structured lessons, quizzes, and progress tracking.',
    approach:
      'Built separate frontend and backend applications with JWT authentication, modular REST APIs, course & lesson management, interactive quizzes, and learner progress tracking.',
    inside: [
      'Decoupled React frontend & Node.js/Express REST API',
      'JWT authentication & user progress tracking',
      'Structured Sanskrit & Newari courses with quizzes',
    ],
    links: [
      { label: 'Frontend repository', url: 'https://github.com/krishnaher0/vedaLearnFrontendWeb' },
      { label: 'Backend repository', url: 'https://github.com/krishnaher0/vedaLearnBackendApi' },
    ],
  },
  {
    id: 'chess-vision',
    num: '04',
    eyebrow: '04 / COMPUTER VISION',
    title: 'Chess Vision',
    description:
      'Turning chessboards in images and video into recognized positions and recorded moves.',
    tags: ['Python', 'OpenCV', 'Machine Learning'],
    bgVar: 'var(--sand)',
    artType: 'chess',
    modalTagline: 'Every move, seen and understood.',
    problem:
      'Manually recording over-the-board chess games interrupts focus, while dedicated electronic chessboards are expensive.',
    approach:
      'Automated chessboard alignment and individual piece detection from images and video streams using OpenCV and Roboflow machine learning models, generating standard PGN files from detected moves.',
    inside: [
      'Automated board alignment & square coordinate mapping',
      'Real-time piece detection via OpenCV & Roboflow models',
      'Automatic PGN (Portable Game Notation) move export',
    ],
    links: [
      { label: 'View repository', url: 'https://github.com/krishnaher0/chess-vision-project' },
    ],
  },
  {
    id: 'eventqueue',
    num: '05',
    eyebrow: '05 / FULL-STACK · COMMUNITY',
    title: 'EventQueue',
    description:
      'Event discovery, bookings and venue listings, with community at the center.',
    tags: ['React', 'Express', 'Socket.IO'],
    bgVar: 'var(--blue)',
    artType: 'eventqueue',
    modalTagline: 'Good events bring people together.',
    problem:
      'Event organizers and attendees needed one connected space for virtual/physical event hosting, venue booking, analytics, and live community interaction.',
    approach:
      'Implemented a full-stack MVC platform with RESTful services for event/venue browsing and booking, integrated blogs, organizer analytics, and Socket-powered notifications and community chat.',
    inside: [
      'Virtual & physical event hosting + venue booking',
      'Real-time Socket.IO notifications & community chat',
      'Integrated blogs & event analytics following MVC',
    ],
    links: [],
  },
  {
    id: 'meat-shop',
    num: '06',
    eyebrow: '06 / FULL-STACK · COMMERCE',
    title: 'Meat Shop',
    description:
      'A complete online ordering experience, from browsing products to tracking an order.',
    tags: ['React', 'Spring Boot', 'MongoDB'],
    bgVar: 'var(--rose)',
    artType: 'meatshop',
    modalTagline: 'A familiar shop, a simpler order.',
    problem:
      'Local specialty food vendors need a clean online ordering experience with clear cart flows, admin inventory control, and live order tracking.',
    approach:
      'Paired a React storefront with Spring Boot RESTful services and MongoDB, supporting secure admin and customer roles, product management, and order tracking.',
    inside: [
      'Product catalog, cart management & order tracking',
      'Role-based authentication for admin & customers',
      'Spring Boot RESTful backend with MongoDB',
    ],
    links: [
      { label: 'Frontend repository', url: 'https://github.com/krishnaher0/Meat_Shop-Frontend' },
      { label: 'Client repository', url: 'https://github.com/krishnaher0/client' },
    ],
  },
];

export const EXPERIENCES = [
  {
    eyebrow: 'FELLOWSHIP · COMPLETED',
    meta: 'Salesforce',
    title: 'Building for the real world',
    org: 'Cloudmandap Pvt. Ltd.',
    description:
      'Focused on Salesforce and built a Production Management System, connecting the workflows of film production from beginning to end.',
  },
  {
    eyebrow: 'EDUCATION',
    meta: 'Feb 2026',
    title: 'BSc (Hons) Computing',
    org: 'Softwarica College of IT and E-commerce',
    description:
      'A foundation in full-stack development, clean architecture and building systems that are maintainable and user-centric.',
  },
  {
    eyebrow: 'BEYOND THE CODE',
    meta: 'Glocal',
    title: 'A business-minded perspective',
    org: 'Business case-study presentation',
    description:
      'Contributed ideas on Hamrobazaar’s gaps and growth opportunities — and how a marketplace can better meet the needs of businesses and people in Nepal.',
  },
];

export const TOOLKIT_CARDS = [
  {
    id: 'frontend',
    eyebrow: 'FRONTEND & MOBILE',
    title: 'The interface',
    bgVar: 'var(--sage)',
    icon: 'code',
    items: ['React', 'JavaScript', 'Flutter', 'Clean Architecture'],
  },
  {
    id: 'backend',
    eyebrow: 'BACKEND & SYSTEMS',
    title: 'The engine',
    bgVar: 'var(--peach)',
    icon: 'terminal',
    items: ['Node.js / Express', 'Spring Boot', 'RESTful APIs', 'Salesforce'],
  },
  {
    id: 'data',
    eyebrow: 'DATA & INFRASTRUCTURE',
    title: 'The foundation',
    bgVar: 'var(--lavender)',
    icon: 'database',
    items: ['PostgreSQL', 'MongoDB', 'AWS', 'Git / GitHub'],
  },
  {
    id: 'vision',
    eyebrow: 'VISION & ANALYTICS',
    title: 'The possibilities',
    bgVar: 'var(--sand)',
    icon: 'sparkles',
    items: ['Python / OpenCV', 'NumPy / PyTorch', 'R', 'Problem Solving'],
  },
];

export const INTERESTS = [
  { icon: '♟', label: 'Chess' },
  { icon: '↗', label: 'Startups' },
  { icon: '△', label: 'Hiking' },
  { icon: '✦', label: 'Problem solving' },
];
