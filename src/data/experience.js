// Skills, Leadership Roles, Education, Achievements, Training & Certifications (verified from resume).

export const skillCategories = [
  {
    id: 'languages',
    title: 'Languages',
    items: ['Python', 'C', 'Java (Basic)', 'JavaScript'],
  },
  {
    id: 'python-data',
    title: 'Python & Data',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'os Module', 'File & Exception Handling'],
  },
  {
    id: 'web',
    title: 'Web Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Tailwind CSS'],
  },
  {
    id: 'backend-db',
    title: 'Backend & Databases',
    items: ['Flask', 'FastAPI', 'MySQL', 'SQLite', 'Cloud Firestore'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'VS Code', 'Microsoft Office'],
  },
];

export const flatTechnologies = [
  'Python',
  'C',
  'Java (Basic)',
  'JavaScript',
  'NumPy',
  'Pandas',
  'Matplotlib',
  'HTML',
  'CSS',
  'Bootstrap',
  'Tailwind CSS',
  'Flask',
  'FastAPI',
  'MySQL',
  'SQLite',
  'Cloud Firestore',
  'Git & GitHub',
  'VS Code',
];

export const leadershipExperience = [
  {
    id: 'gsa-2026',
    role: 'Campus Representative, Google Gemini',
    organization: 'Google Student Ambassador Program',
    meta: 'GID 14083 • 2026 – Present',
    type: 'Leadership',
    summary:
      'Representing Google Gemini on campus by completing monthly program tasks, running product trials, and hosting orientation sessions.',
    highlights: [
      'Hosted the virtual Product Trial event "Game On: Imagine the Impossible"',
      'Run hands-on Gemini orientation sessions and guide peers on practical AI workflows',
    ],
  },
  {
    id: 'sih-2026-lead',
    role: 'Team Leader — KisanSetu (SIH 2026)',
    organization: 'Smart India Hackathon • PS ID 26032',
    meta: '6-Member Team • 2026',
    type: 'Hackathon',
    summary:
      'Leading a 6-member squad on a Smart Automation problem statement to digitise farmer registration and mandi procurement queues.',
    highlights: [
      'Shortlisted for Round 2 of internal SIH 2026 selection by KIPM Innovators Foundation',
      'Built working FastAPI + Cloud Firestore prototype with live queue board & multi-language UI',
    ],
  },
  {
    id: 'mygov-ambassador',
    role: 'Campus Ambassador',
    organization: 'MyGov (Government of India)',
    meta: '2026 – Present',
    type: 'Community',
    summary:
      'Selected to represent the MyGov citizen engagement portal on campus—bridging national digital initiatives and student participation.',
    highlights: [
      'Promote national innovation challenges, quizzes, and civic-tech campaigns on campus',
      'Encourage student participation in digital governance programs',
    ],
  },
  {
    id: 'vigyantrix',
    role: 'Management Subordinate',
    organization: 'VigyanTrix Robo Club, KIPM',
    meta: 'Former • Club Operations',
    type: 'Management',
    summary:
      'Assisted club leadership and supported technical project execution and student-led engineering coordination.',
    highlights: [
      'Supported cross-team logistics, scheduling, and project execution across club activities',
      'Streamlined coordination between student builders and organizing leads',
    ],
  },
];

export const educationData = [
  {
    id: 'btech-aiml',
    degree: 'B.Tech, Computer Science & Engineering (AI & ML)',
    institution: 'KIPM College of Engineering and Technology, Gorakhpur | AKTU',
    period: '2025 – 2029',
    detail: 'Coursework: C Programming (Stacks), Python Programming, Data Structures',
  },
  {
    id: 'class-xii',
    degree: 'Class XII (CBSE)',
    institution: 'Excellence Academy',
    period: '2024',
  },
  {
    id: 'class-x',
    degree: 'Class X (CBSE)',
    institution: 'Excellence Academy',
    period: '2022',
  },
];

export const achievementsAndCertifications = {
  achievements: [
    'Shortlisted for Round 2 of the internal SIH 2026 selection by KIPM Innovators Foundation.',
    'Qualified for Stage 2 mentorship and evaluation in Master Mentors Geo-Enabling Indian Scholars (MMGEIS).',
  ],
  training: [
    'Python Programming (3 weeks, completed) — KIPM College of Engineering and Technology.',
  ],
  certifications: [
    'TCS iON: Generative AI Essentials, AI For All & AI Fundamentals (23 May 2026).',
    'HCL GUVI: Bharat AI Initiative — Artificial Intelligence Modules.',
  ],
};
