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
  linkedin: 'https://www.linkedin.com/in/krishna-bhandari-365748427/',
};

export const MASCOT_QUIPS = [
  'A little curious. A lot to build.',
  'Hey, nice to meet you!',
  'Good ideas start with a hello.',
  'Live the present. Build what’s next.',
];

export const PROJECTS = [
  {
    id: 'project-erp',
    num: '01',
    eyebrow: '01 / BUSINESS SYSTEMS',
    title: 'ProjectERP',
    status: 'Live',
    liveUrl: 'https://projecterp-web.vercel.app',
    description:
      'Voice-operated ERP for Nepali furniture, tiles and hardware shops — speak in Nepali or English, confirm the draft, done.',
    tags: ['React', 'NestJS', 'PostgreSQL'],
    bgVar: 'var(--sage)',
    artType: 'erp',
    modalTagline: 'Less busywork. Better business.',
    problem:
      'Growing furniture and hardware businesses often run accounting ledgers, warehouse stock, and shop-floor manufacturing in disconnected spreadsheets — creating blind spots and slow reconciliation.',
    approach:
      'Built and deployed a multi-tenant ERP (React + TypeScript services + PostgreSQL on Vercel, Render and Neon) with a supervised assistant: it drafts sales, purchases and payments from typed or spoken Nepali/English, and nothing posts until the owner confirms.',
    inside: [
      'Chat + push-to-talk voice in Nepali and English, confirm-before-post',
      'Multi-tenant domain separation with PostgreSQL',
      'Attendance, payments due, reports and a platform-admin trial flow',
    ],
    links: [
      { label: 'Visit live product', url: 'https://projecterp-web.vercel.app' },
      { label: 'Explore repository', url: 'https://github.com/DreaminProjects/ProjectERP' },
    ],
  },
  {
    id: 'kalpit-films',
    num: '02',
    eyebrow: '02 / PRODUCTION PLATFORM · PARTNERSHIP',
    title: 'Kalpit Films',
    status: 'Live',
    liveUrl: 'https://app.kalpitfilms.com',
    description:
      'End-to-end production platform for Kalpit Films, the production company I am in partnership in — projects, people and roles in one workspace.',
    tags: ['React', 'NestJS', 'PostgreSQL'],
    bgVar: 'var(--peach)',
    artType: 'production',
    modalTagline: 'From first idea to final frame.',
    problem:
      'A production company runs many projects with many people in different roles per project; scripts, casting, schedules and approvals fragment across chats and spreadsheets.',
    approach:
      'Built and deployed the platform behind app.kalpitfilms.com (React PWA + NestJS + PostgreSQL, media in Cloudflare R2) with approved access, per-project roles and a website editor that publishes to kalpitfilms.com.',
    inside: [
      'Many projects, many people, different roles per project',
      'Request-access flow with superadmin approval — no open registration',
      'Website editor publishing to the public kalpitfilms.com site',
    ],
    links: [
      { label: 'Open platform', url: 'https://app.kalpitfilms.com' },
      { label: 'Visit website', url: 'https://kalpitfilms.com' },
    ],
  },
  {
    id: 'business-basecamp',
    num: '03',
    eyebrow: '03 / CONTENT · YOUTUBE',
    title: 'Business Basecamp',
    status: 'Live',
    liveUrl: 'https://www.youtube.com/@Business-Basecamp',
    description:
      'A global English business-documentary channel: booms, busts, markets and the decisions behind them.',
    tags: ['Storytelling', 'Research', 'Video'],
    bgVar: 'var(--sand)',
    artType: 'eventqueue',
    modalTagline: 'Booms, busts and the decisions behind them.',
    problem:
      'Business stories are usually told as dry news or hype; the decisions and numbers behind booms and busts rarely get a clear, watchable telling.',
    approach:
      'Researching, scripting and producing voice-led documentary videos, with a second geography/history channel, GoThere Atlas, alongside it.',
    inside: [
      'Researched scripts with real numbers and business takeaways',
      'Voice-led production built around my own narration',
      'Also: GoThere Atlas, a geography and history channel',
    ],
    links: [
      { label: 'Watch on YouTube', url: 'https://www.youtube.com/@Business-Basecamp' },
      { label: 'GoThere Atlas', url: 'https://www.youtube.com/@GoThereAtlas' },
    ],
  },
  {
    id: 'production-management',
    num: '04',
    eyebrow: '04 / SALESFORCE · FELLOWSHIP',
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
    num: '05',
    eyebrow: '05 / FULL-STACK · EDUCATION',
    title: 'VedLingua',
    status: 'In progress',
    description:
      'A language-learning platform making local-language learning structured and approachable. In progress — not deployed yet.',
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
      { label: 'Frontend repository', url: 'https://github.com/DreaminProjects/vedaLearnFrontendWeb' },
      { label: 'Backend repository', url: 'https://github.com/DreaminProjects/vedaLearnBackendApi' },
    ],
  },
  {
    id: 'chess-vision',
    num: '06',
    eyebrow: '06 / COMPUTER VISION',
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
    num: '07',
    eyebrow: '07 / FULL-STACK · COMMUNITY',
    title: 'EventQueue',
    status: 'Live',
    liveUrl: 'https://event-queue-frontend.vercel.app',
    description:
      'Live event discovery, bookings and venue listings, with community at the center.',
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
    links: [
      { label: 'Visit live product', url: 'https://event-queue-frontend.vercel.app' },
      { label: 'Frontend repository', url: 'https://github.com/DreaminProjects/EventQueue_Frontend' },
      { label: 'Backend repository', url: 'https://github.com/DreaminProjects/Events_Queue_Backend' },
    ],
  },
  {
    id: 'meat-shop',
    num: '08',
    eyebrow: '08 / FULL-STACK · COMMERCE',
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
