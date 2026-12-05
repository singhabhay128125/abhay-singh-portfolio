// Real portfolio projects synced with resume & live screenshots.

export const projectFilters = ['ALL', 'SMART AUTOMATION', 'WEB APP'];

export const projectsData = [
  {
    id: 'kisansetu',
    title: 'KisanSetu',
    displayTitle: 'KISANSETU',
    subtitle: 'KisanQueue • SIH 2026 PS ID 26032',
    category: 'SMART AUTOMATION',
    frameLabel: 'KISANSETU · SMART AUTOMATION',
    role: 'Team Leader (6 members)',
    year: '2026',
    summary: 'Smart procurement & digital queue management built for Indian farmers.',
    description:
      'Led a 6-member Smart India Hackathon 2026 team on Problem Statement ID 26032 (Smart Automation) to digitise farmer registration and mandi procurement queues. Built a working prototype featuring token tracking, live Mandi LED queue board, Waiting/Called/Completed status, estimated waiting time, Officer Command Center, and multi-language support backed by Cloud Firestore.',
    highlights: [
      'Digital farmer registration & instant token generation (KQ-2026 format)',
      'Live Mandi LED Display Board with Waiting / Called / Completed status & voice calls',
      'Officer Procurement Command Center with counter management & analytics',
      'Configured Cloud Firestore security rules & test DB modes; multi-language UI',
    ],
    tools: [
      'Python',
      'FastAPI',
      'Jinja2',
      'Tailwind CSS',
      'HTML',
      'CSS',
      'JavaScript',
      'Cloud Firestore',
    ],
    coverImage: '/assets/projects/kisansetu-home.jpg',
    gallery: [
      {
        src: '/assets/projects/kisansetu-home.jpg',
        caption: 'Landing Portal & Quick Queue Tracker',
      },
      {
        src: '/assets/projects/kisansetu-live-board.png',
        caption: 'Live Mandi LED Display Board (Voice Calls & Counters)',
      },
      {
        src: '/assets/projects/kisansetu-command-center.jpg',
        caption: 'Officer Procurement Command Center',
      },
      {
        src: '/assets/projects/kisansetu-register.png',
        caption: 'Farmer Registration Portal',
      },
      {
        src: '/assets/projects/kisansetu-track.png',
        caption: 'Live Token Status Tracker',
      },
    ],
    liveUrl: '',
    sourceUrl: 'https://github.com/singhabhay128125/KisanQueue',
    featured: true,
  },
  {
    id: 'pyq-hub',
    title: 'PYQ Hub',
    displayTitle: 'PYQ HUB',
    subtitle: 'Previous Year Question Paper Learning Platform • Mini Project',
    category: 'WEB APP',
    frameLabel: 'PYQ HUB · WEB APP',
    role: 'Team Leader (3 members)',
    year: '2026',
    summary: 'Find. View. Download. Prepare — structured past-paper platform deployed live.',
    description:
      'Led a 3-member college mini project team to build a centralized platform for finding and downloading previous year question papers across school boards (10th & 12th UP Board), university courses (BTech, BA, BSc, BCom, MTech), SSC, and Railway exams. Planned the student registration workflow, frontend UI/UX, browsing flow (Category → Course → Subject → Year → PDF), and admin panel—deployed live at pyqhubs.netlify.app.',
    highlights: [
      'Structured drill-down browsing: Category → Course → Subject → Year → PDF',
      'Embedded in-browser PDF viewer, reading progress tracker, and clean offline downloads',
      'Dedicated Admin Panel for paper indexing, curation, and student registration flow',
      'Covers Class 10th/12th UP Board, University degrees, SSC, and Railway exams',
    ],
    tools: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Python', 'Flask', 'SQLite'],
    coverImage: '/assets/projects/pyqhub-home.jpg',
    gallery: [
      {
        src: '/assets/projects/pyqhub-home.jpg',
        caption: 'Home Page & Instant PYQ PDF Archive',
      },
      {
        src: '/assets/projects/pyqhub-categories.jpg',
        caption: 'Browse by Category (SSC, Railway, UP Board)',
      },
      {
        src: '/assets/projects/pyqhub-about.jpg',
        caption: 'Platform Overview & Online PDF Viewer Features',
      },
    ],
    liveUrl: 'https://pyqhubs.netlify.app',
    sourceUrl: '',
    featured: true,
  },
];
