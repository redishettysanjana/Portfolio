export const PERSONAL_INFO = {
  fullName: 'Redishetty Sanjana',
  firstName: 'Sanjana',
  initials: 'RS',
  role: 'Computer Science Student | Aspiring Software Developer',
  availability: 'Open to Opportunities',
  location: 'Hyderabad, India',
  college: 'Malla Reddy College of Engineering for Women',
  cgpa: '9.14',

  email: 'redishettysanjana@gmail.com',
  isEmailPlaceholder: false,

  linkedin: 'https://linkedin.com/in/redishettysanjana/',
  github: 'https://github.com/redishettysanjana/',

  resumePath: '/Redishetty_Sanjana_Resume.pdf',
  resumeFileName: 'Redishetty_Sanjana_Resume.pdf',

  heroHeadline: "Building ideas into functional digital experiences.",
  heroIntro:
    "I'm a final-year Computer Science & Engineering student passionate about frontend and full-stack development — crafting clean, practical web applications with React, Python, Flask, and SQL.",

  aboutIntro:
    "I'm a passionate Computer Science & Engineering student interested in building practical, user-friendly web applications. I enjoy turning ideas into functional products using modern web technologies, exploring backend development, and continuously improving my problem-solving skills.",
  aboutDetails: [
    'Currently in my final year of B.Tech in Computer Science and Engineering at Malla Reddy College of Engineering for Women with a CGPA of 9.14.',
    'I enjoy working across the stack — designing responsive interfaces with HTML, CSS, JavaScript, and React.js, and building structured backend APIs with Python, Flask, and relational databases like SQLite and PostgreSQL.',
    'Outside coursework, I focus on strengthening core computer science fundamentals, practicing problem solving, and turning real-world ideas into working software projects.',
  ],
};

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'cgpa',
    value: '9.14',
    label: 'CGPA',
    description: 'Consistent academic record in B.Tech CSE',
    icon: 'GraduationCap',
  },
  {
    id: 'projects',
    value: '5+',
    label: 'Personal & Academic Projects',
    description: 'Full-stack, frontend, and AI-integrated apps',
    icon: 'FolderGit2',
  },
  {
    id: 'fullstack',
    value: 'Full Stack',
    label: 'Development Interest',
    description: 'Frontend polish paired with clean REST APIs',
    icon: 'Layers',
  },
  {
    id: 'learner',
    value: 'Continuous',
    label: 'Learner',
    description: 'Exploring modern tools, SQL, and AI/ML basics',
    icon: 'Sparkles',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Responsive, accessible user interfaces',
    icon: 'MonitorSmartphone',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Server-side logic and structured APIs',
    icon: 'Server',
    skills: ['Python', 'Flask', 'REST APIs'],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational data modeling and queries',
    icon: 'Database',
    skills: ['SQL', 'SQLite'],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Version control and everyday workflow',
    icon: 'Wrench',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
  {
    id: 'fundamentals',
    title: 'CS Fundamentals',
    description: 'Core engineering concepts from coursework',
    icon: 'Cpu',
    skills: [
      'Data Structures',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'AI/ML Fundamentals',
    ],
  },
];

export const PROJECT_FILTERS = ['All', 'Full Stack', 'AI / ML', 'Frontend'];

/**
 * Project details verified directly from github.com/redishettysanjana repositories.
 */
export const PROJECTS = [
  {
    id: 'civicfix',
    title: 'CivicFix',
    subtitle: 'Multi-tenant civic issue reporting & management platform',
    category: 'Full Stack',
    featured: true,
    isTeamProject: false,
    shortDescription:
      'A web-based community complaint management system connecting residents, administrators, and officers to report, assign, track, and resolve civic issues transparently.',
    fullDescription:
      'CivicFix simplifies how residents report and track issues across government departments and housing societies. It implements a multi-tenant frontend-backend architecture with JWT authentication, role-based access control, escalation rules, audit logs, and secure resolution evidence uploads stored in private Supabase Storage.',
    techStack: [
      'React.js',
      'Python',
      'Flask',
      'PostgreSQL',
      'SQLAlchemy',
      'JWT',
      'Axios',
      'Supabase Storage',
    ],
    features: [
      'Role-based dashboards for Residents, Administrators, and Officers with JWT authentication',
      'Organization creation, join request approvals, department management, and audit logs',
      'Complaint lifecycle tracking: submit, edit/cancel, assign, update status, confirm resolution, and reopen',
      'Configurable escalation rules and role-restricted evidence uploads via private Supabase Storage',
    ],
    githubUrl: 'https://github.com/redishettysanjana/CivicFix',
    liveUrl: 'https://civic-fix-gray.vercel.app/',
    screenshots: [
      {
        src: '/projects/civicfix-home.png',
        alt: 'CivicFix landing page interface',
        caption: 'Landing Page',
      },
      {
        src: '/projects/civicfix-admin.png',
        alt: 'CivicFix administrator dashboard showing complaints and metrics',
        caption: 'Admin Dashboard',
      },
    ],
    previewType: 'image',
  },
  {
    id: 'interviewiq-ai',
    title: 'InterviewIQ-AI',
    subtitle: 'AI-powered HR mock interview practice platform',
    category: 'AI / ML',
    featured: true,
    isTeamProject: false,
    shortDescription:
      'An AI-powered interview preparation platform that lets users practice HR interview questions with voice input, live transcripts, and Gemini AI feedback.',
    fullDescription:
      'InterviewIQ helps candidates practice mock interviews and improve communication skills in a responsive dark-themed interface. Answers are evaluated using Google Gemini AI to generate Communication, Confidence, and Clarity scores along with actionable strengths, improvement tips, and a final session summary.',
    techStack: ['React.js', 'Vite', 'JavaScript', 'CSS3', 'Gemini API'],
    features: [
      'Voice-based HR interview practice with live transcript generation',
      'AI-powered answer evaluation powered by Google Gemini API',
      'Communication, Confidence, and Clarity scoring with personalized feedback',
      'Multi-question sessions concluding with a structured interview summary',
    ],
    githubUrl: 'https://github.com/redishettysanjana/InterviewIQ-AI',
    liveUrl: 'https://interview-iq-ai-black.vercel.app/',
    screenshots: [
      {
        src: '/projects/interviewiq-home.png',
        alt: 'InterviewIQ-AI landing page',
        caption: 'Home Page',
      },
      {
        src: '/projects/interviewiq-feedback.png',
        alt: 'InterviewIQ-AI feedback and scoring screen',
        caption: 'AI Feedback & Scoring',
      },
    ],
    previewType: 'image',
  },
  {
    id: 'task-manager',
    title: 'Task Manager',
    subtitle: 'Full-stack daily task organizer with search & filters',
    category: 'Full Stack',
    featured: true,
    isTeamProject: false,
    shortDescription:
      'A task management web application that enables users to add, edit, delete, complete, search, and filter tasks with priority levels and persistent SQLite storage.',
    fullDescription:
      'Built with Python Flask and SQLite, this full-stack application provides a straightforward workflow for organizing everyday tasks. Users can assign High, Medium, or Low priority levels, search across tasks, switch between All, Pending, and Completed views, and rely on persistent relational storage.',
    techStack: ['Python', 'Flask', 'SQLite', 'HTML5', 'CSS3'],
    features: [
      'Create, edit, delete, and mark tasks as completed',
      'Priority levels (High, Medium, Low) with live status summary counts',
      'Keyword search across task entries',
      'Filter views for All, Pending, and Completed tasks backed by SQLite',
    ],
    githubUrl: 'https://github.com/redishettysanjana/Task-Manager',
    liveUrl: 'https://task-manager-flask-jpn6.onrender.com/',
    screenshots: [
      {
        src: '/projects/taskmanager-home.png',
        alt: 'Task Manager web app showing task list, priorities, and filters',
        caption: 'Task List View',
      },
    ],
    previewType: 'image',
  },
  {
    id: 'weather-app',
    title: 'Weather App',
    subtitle: 'Responsive worldwide weather & 5-day forecast app',
    category: 'Frontend',
    featured: false,
    isTeamProject: false,
    shortDescription:
      'A responsive weather application with worldwide city search, location suggestions, current conditions, 5-day forecasts, and °C/°F temperature conversion.',
    fullDescription:
      'Explore weather conditions across cities, countries, continents, and remote locations. Built with vanilla HTML5, CSS3, and JavaScript, it integrates Open-Meteo Weather & Geocoding APIs alongside REST Countries and CountriesNow APIs, featuring dynamic weather-reactive themes and graceful error handling.',
    techStack: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Open-Meteo API',
      'REST Countries API',
    ],
    features: [
      'Worldwide city, country, and continent search with live autocomplete suggestions',
      'Current weather details: temperature, conditions, humidity, wind speed, and precipitation',
      '5-day weather forecast with Celsius (°C) and Fahrenheit (°F) toggle',
      'Dynamic background themes matching weather conditions and API error handling',
    ],
    githubUrl: 'https://github.com/redishettysanjana/weather-app',
    liveUrl: 'https://redishettysanjana.github.io/weather-app/',
    screenshots: [],
    previewType: 'weather-ui',
  },
  {
    id: 'medical-chatbot',
    title: 'Medical Chatbot',
    subtitle: 'Conversational health-info assistant built with Django & Gemini',
    category: 'AI / ML',
    featured: false,
    isTeamProject: true,
    teamLabel: 'Team Project',
    shortDescription:
      'A team-based academic project providing an AI-powered conversational medical chatbot with user authentication and an admin user-management dashboard.',
    fullDescription:
      'Developed collaboratively as a team academic project, the Medical Chatbot allows authenticated users to ask general medical and health-related questions and receive conversational answers via the Google Gemini API. Built on Django and SQLite, it also includes an administrator interface for managing user accounts.',
    techStack: [
      'Django',
      'Python',
      'Gemini API',
      'SQLite',
      'HTML5',
      'CSS3',
      'JavaScript',
    ],
    features: [
      'User registration, login, and logout backed by Django and SQLite',
      'Conversational medical Q&A powered by the Google Gemini API',
      'Dedicated administrator login and user management dashboard',
      'Activate, block, unblock, or delete registered user accounts',
    ],
    githubUrl: 'https://github.com/redishettysanjana/Medical-Chatbot',
    liveUrl: 'https://medical-chatbot-zwl7.onrender.com',
    screenshots: [
      {
        src: '/projects/medicalchatbot-chat.png',
        alt: 'Medical Chatbot conversation screen powered by Gemini API',
        caption: 'Chatbot Interface',
      },
    ],
    previewType: 'image',
  },
];

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'B.Tech – Computer Science and Engineering',
    institution: 'Malla Reddy College of Engineering for Women',
    score: 'CGPA: 9.14',
    period: '2023 – 2027',
    location: 'Hyderabad, India',
    highlights: [
      'Core coursework: Data Structures, OOP, DBMS, Operating Systems, Computer Networks, AI/ML Fundamentals',
      'Built full-stack, frontend, and AI-integrated web applications alongside academics',
    ],
    isPlaceholder: false,
  },
  {
    id: 'intermediate',
    degree: 'Intermediate – MPC',
    institution: 'St.Francis College for Women',
    score: 'Percentage: 93.7%',
    period: '2021 – 2023',
    location: 'Hyderabad, India',
    highlights: [],
    isPlaceholder: false,
  },
  {
    id: 'ssc',
    degree: 'SSC (Secondary School Certificate)',
    institution: "St.Anthony's Girls High School",
    score: 'GPA: 10.0',
    period: '2021',
    location: 'Hyderabad, India',
    highlights: [],
    isPlaceholder: false,
  },
];

/**
 * Keep certifications truthful and editable.
 * Replace entries in `CERTIFICATIONS` when you have verified certificates to share.
 */
export const CERTIFICATIONS = [
  // Example entry structure (uncomment and fill in when ready):
  // {
  //   id: 'cert-1',
  //   title: 'Certificate Title',
  //   issuer: 'Issuing Organization',
  //   date: 'Month Year',
  //   credentialUrl: 'https://...',
  // },
];

export const LEARNING_FOCUS = [
  {
    id: 'focus-react',
    title: 'Modern Frontend Engineering',
    description:
      'Refining component architecture, state management, responsive CSS systems, and accessible UI patterns in React.',
  },
  {
    id: 'focus-backend',
    title: 'Backend APIs & Relational Databases',
    description:
      'Deepening practical experience designing RESTful endpoints with Python/Flask, authentication flows, and SQL queries.',
  },
  {
    id: 'focus-dsa',
    title: 'Problem Solving & CS Fundamentals',
    description:
      'Practicing data structures and algorithms while reinforcing OOP, DBMS, operating systems, and computer networks.',
  },
  {
    id: 'focus-ai',
    title: 'Applied AI Integration',
    description:
      'Exploring foundational AI/ML concepts and integrating LLM APIs cleanly into practical web applications.',
  },
];

/**
 * Contact Form Integration Config.
 * To enable live email delivery, create a free account on Formspree (https://formspree.io)
 * and paste your form endpoint below (e.g., 'https://formspree.io/f/yourFormId').
 */
export const CONTACT_FORM_CONFIG = {
  formspreeEndpoint: '',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
