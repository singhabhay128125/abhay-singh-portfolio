// Central site configuration — edit personal identity, links, and section toggles here.

export const siteConfig = {
  websiteUrl: 'https://abhay-singh.vercel.app/',
  storageKeys: {
    motion: 'abhay_portfolio_motion',
  },

  identity: {
    fullName: 'Abhay Singh',
    displayName: 'Abhay',
    monogram: 'AS',
    profession: 'CSE (AI & ML) | Full Stack & Python Developer',
    roleLine2: 'Google Student Ambassador • SIH 2026 Team Leader',
    availability: 'Open to AI/ML & SWE Internships',
    headline: 'Abhay',
    intro:
      "Second-year B.Tech CSE (AI & ML) student at AKTU and Google Student Ambassador with hands-on experience building web applications in Python. Seeking an AI/ML or software development internship to apply my skills and solve real-world problems.",
    aboutParagraphs: [
      "I'm Abhay Singh, a 2nd-year B.Tech Computer Science & Engineering (AI & ML) student (2025–2029) at KIPM College of Engineering and Technology, Gorakhpur (AKTU), building practical web and Python-powered applications.",
      'On campus, I serve as Campus Representative for Google Gemini (Google Student Ambassador Program, GID 14083) and Campus Ambassador for MyGov India, and previously served as a Management Subordinate at VigyanTrix Robo Club, KIPM.',
      'From leading a 6-member Smart India Hackathon 2026 squad on KisanSetu (Shortlisted Round 2) to launching PYQ Hub live for students, I focus on turning real-world bottlenecks into clean, accessible software.',
    ],
    manifestoQuote: 'I BUILD PRACTICAL AI & WEB SOLUTIONS.',
    location: 'Gorakhpur, Uttar Pradesh, India',
    shortLocation: 'Gorakhpur, India',
    portrait: '/abhay.jpg',
    resumeUrl:
      'https://drive.google.com/file/d/17q30_pl6C6NljHR_vQCXHgss59YpLExl/view?usp=sharing',
    verifiedDetails: [
      { id: 'name', label: 'Name', value: 'Abhay Singh' },
      { id: 'degree', label: 'Education', value: "B.Tech CSE (AI & ML) '29 @AKTU" },
      { id: 'location', label: 'Based In', value: 'Gorakhpur, UP, India' },
      { id: 'gsa', label: 'Google Gemini', value: 'Student Ambassador (GID 14083)' },
      { id: 'mygov', label: 'MyGov India', value: 'Campus Ambassador (2026–Present)' },
      { id: 'availability', label: 'Availability', value: 'Open to AI/ML & SWE Internships' },
    ],
  },

  navLinks: [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],

  heroStats: [
    {
      value: '02',
      label: 'SHIPPED PROJECTS',
      tone: 'accent',
    },
    {
      value: 'GORAKHPUR',
      label: 'UTTAR PRADESH, INDIA',
      tone: 'light',
      showPin: true,
    },
    {
      value: 'OPEN',
      label: 'AI/ML & SWE INTERNSHIPS',
      tone: 'blue',
    },
  ],

  contact: {
    email: 'abhaysingh53215@gmail.com',
    phoneDisplay: '+91-7355302753',
    phoneHref: 'tel:+917355302753',
    whatsappDigits: '917355302753',
    whatsappDefaultText: 'Hi Abhay, I saw your portfolio and would like to connect.',
    subheading:
      'Open to AI/ML and software development internships, hackathon collaborations, and campus tech initiatives. Reach out via email, phone, or WhatsApp.',
  },

  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@singhabhay128125',
      url: 'https://github.com/singhabhay128125',
      icon: 'Github',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Abhay Singh',
      url: 'https://www.linkedin.com/in/abhay-singh-33070637a',
      icon: 'Linkedin',
    },
    {
      id: 'instagram-main',
      label: 'Instagram',
      handle: '@singhabhay128125',
      url: 'https://www.instagram.com/singhabhay128125',
      icon: 'Instagram',
    },
    {
      id: 'instagram-creative',
      label: 'Instagram (Tech)',
      handle: '@innovative_abhay',
      url: 'https://www.instagram.com/innovative_abhay',
      icon: 'Instagram',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'Abhay Singh',
      url: 'https://www.facebook.com/share/1F476o2GXE/',
      icon: 'Facebook',
    },
  ],

  preferences: {
    showEducation: true,
    showExperience: true,
    showAchievements: true,
    showDownloadResume: true,
    showContactForm: true,
  },
};
