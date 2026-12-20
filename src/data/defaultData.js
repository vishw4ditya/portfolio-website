// Initial structured portfolio data extracted from Aditya Vishwakarma's resume & requirements.
// Used as a seamless fallback when Firestore is not yet configured or before collections are seeded.

export const DEFAULT_PROFILE = {
  fullName: 'ADITYA VISHWAKARMA',
  firstName: 'ADITYA',
  lastName: 'VISHWAKARMA',
  monogram: 'ADITYA',
  roleLabel: 'FULL-STACK DEVELOPER',
  heroHeadlineLine1: 'BUILDING',
  heroHeadlineLine2: 'DIGITAL',
  heroHeadlineLine3: 'EXPERIENCES.',
  ctaText: 'HIRE ME NOW',
  email: 'aditya7526089488@gmail.com',
  phone: '+91 9519761670',
  location: 'Maharajganj, Uttar Pradesh, India',
  portraitUrl: '/images/aditya-portrait.jpg',
  resumeUrl: '',
  aboutTitle: 'ENGINEERING SCALABLE WEB SYSTEMS WITH PRECISION.',
  aboutSummary:
    'I am Aditya Vishwakarma, a Full-Stack Developer specializing in the MERN stack, Next.js, and Firebase cloud architectures. Currently working as a Full-Stack Developer Intern at UXDLab Software, I build role-based dashboards, RESTful APIs, and responsive user interfaces that bridge clean engineering with purposeful design.',
  aboutJourney:
    'With a B.Tech in Electrical Engineering from Kamla Nehru Institute of Technology (KNIT), Sultanpur, my journey into software engineering grew out of a passion for solving real-world operational problems through structured code, clean NoSQL/SQL data modeling, and intuitive frontend systems.',
  aboutInterests: [
    'MERN Stack Architecture',
    'Role-Based Access Control (RBAC)',
    'RESTful API Design',
    'Cloud & Firebase Services',
    'Responsive UI Systems',
    'System Design & DSA',
  ],
  isPublished: true,
};

export const DEFAULT_PROJECTS = [
  {
    id: 'spartan28',
    name: 'Spartan28',
    category: 'Fitness Management App + Admin Dashboard',
    shortDescription:
      'Full-stack fitness management ecosystem featuring member onboarding, workout & plan tracking, and a dedicated administrative control center.',
    detailedDescription:
      'Spartan28 is a comprehensive fitness management platform built to streamline gym operations and member engagement. It pairs a responsive member-facing web application with an admin dashboard for managing memberships, trainers, attendance, schedules, and analytics.',
    thumbnailUrl: '',
    galleryImages: [],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT'],
    githubUrl: 'https://github.com/vishw4ditya',
    liveUrl: '',
    appUrl: '',
    status: 'Completed',
    featured: true,
    order: 1,
    isPublished: true,
  },
  {
    id: 'karnalikrishna',
    name: 'KarnaliKrishna',
    category: 'Full-Stack E-Commerce Platform',
    shortDescription:
      'End-to-end e-commerce storefront with dynamic product catalogs, cart & checkout workflows, order tracking, and inventory administration.',
    detailedDescription:
      'KarnaliKrishna is a full-stack e-commerce platform engineered for smooth shopping experiences and reliable backend order management. Features include category filtering, authenticated user accounts, shopping cart persistence, order lifecycle management, and an admin panel for product & inventory updates.',
    thumbnailUrl: '',
    galleryImages: [],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'REST APIs'],
    githubUrl: 'https://github.com/vishw4ditya',
    liveUrl: '',
    appUrl: '',
    status: 'Completed',
    featured: true,
    order: 2,
    isPublished: true,
  },
  {
    id: 'customer-management-system',
    name: 'Customer Management System',
    category: 'MERN Application',
    shortDescription:
      'Multi-role MERN application with JWT authentication, 5-tier RBAC middleware, branch management, and responsive service record dashboards.',
    detailedDescription:
      'Developed a full-stack MERN application with JWT-based authentication and role-based authorization for five user roles using Express.js middleware. Built RESTful APIs in Node.js and Express.js for customer, branch, and user management with complete CRUD functionality, alongside responsive React.js dashboards with Tailwind CSS and protected routes.',
    thumbnailUrl: '',
    galleryImages: [],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS', 'Git'],
    githubUrl: 'https://github.com/vishw4ditya/DSRBackend',
    liveUrl: 'https://dsr-frontend-puce.vercel.app',
    appUrl: 'https://dsr-frontend-puce.vercel.app',
    status: 'Live',
    featured: true,
    order: 3,
    isPublished: true,
  },
  {
    id: 'athlete-hub',
    name: 'Athlete Hub',
    category: 'Full-Stack MERN Application',
    shortDescription:
      'Dedicated platform connecting athletes, coaches, and sponsors with role-specific profiles, secure JWT auth, and Axios API integration.',
    detailedDescription:
      'Built secure JWT authentication and profile management for three user types (athletes, coaches, and sponsors) in a full-stack MERN application. Developed RESTful APIs in Node.js and Express.js for user registration, login, and profile management, paired with responsive React.js interfaces using React Hooks, Axios, and Tailwind CSS.',
    thumbnailUrl: '',
    galleryImages: [],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Axios', 'Tailwind CSS'],
    githubUrl: 'https://github.com/vishw4ditya/athlete_hub',
    liveUrl: 'https://athlete-hub-mts6.onrender.com',
    appUrl: 'https://athlete-hub-mts6.onrender.com',
    status: 'Live',
    featured: true,
    order: 4,
    isPublished: true,
  },
];

export const DEFAULT_SKILLS = [
  {
    id: 'programming',
    category: 'Programming',
    order: 1,
    items: ['JavaScript (ES6+)', 'SQL', 'C++'],
    isPublished: true,
  },
  {
    id: 'frontend',
    category: 'Frontend',
    order: 2,
    items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
    isPublished: true,
  },
  {
    id: 'backend',
    category: 'Backend',
    order: 3,
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Authentication'],
    isPublished: true,
  },
  {
    id: 'databases',
    category: 'Databases',
    order: 4,
    items: ['MongoDB', 'MongoDB Atlas', 'SQL'],
    isPublished: true,
  },
  {
    id: 'libraries',
    category: 'Libraries',
    order: 5,
    items: ['Axios', 'React Hooks'],
    isPublished: true,
  },
  {
    id: 'concepts',
    category: 'Concepts',
    order: 6,
    items: [
      'Full-Stack Development',
      'RBAC',
      'CRUD Operations',
      'OOPs',
      'System Design',
      'DBMS',
      'CN',
      'OS',
      'DSA',
    ],
    isPublished: true,
  },
  {
    id: 'tools',
    category: 'Tools',
    order: 7,
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Render', 'Vercel', 'Netlify'],
    isPublished: true,
  },
];

export const DEFAULT_EXPERIENCES = [
  {
    id: 'uxdlab-software',
    company: 'UXDLab Software',
    role: 'Full-Stack Developer Intern',
    employmentType: 'Internship',
    startDate: 'September 2026',
    endDate: 'Present',
    companyLogoUrl: '',
    description:
      'Designing and developing scalable dashboard websites and full-stack web applications with a focus on clean architecture, reusability, and cloud integration.',
    responsibilities: [
      'Developing RESTful APIs using Node.js, Express.js and MongoDB.',
      'Implementing authentication and cloud services using Next.js, React.js and Firebase.',
      'Designing and developing reusable, maintainable dashboard websites and applications.',
    ],
    technologies: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Firebase'],
    order: 1,
    isPublished: true,
  },
];

export const DEFAULT_EDUCATION = [
  {
    id: 'knit-sultanpur',
    institution: 'Kamla Nehru Institute of Technology (KNIT), Sultanpur',
    degree: 'Bachelor of Technology (B.Tech) in Electrical Engineering',
    startDate: 'January 2022',
    endDate: 'May 2026',
    grade: 'CGPA: 7.15/10',
    location: 'Sultanpur, Uttar Pradesh, India',
    highlights: [
      'Head of Singing Domain, Cultural Council, KNIT Sultanpur.',
      'Represented the institute in intercollegiate cricket tournaments.',
    ],
    order: 1,
    isPublished: true,
  },
];

export const DEFAULT_CERTIFICATIONS = [
  {
    id: 'databricks-sql',
    title: 'SQL Analytics and Business Intelligence on Databricks',
    issuer: 'Databricks',
    issueDate: 'June 2026',
    imageUrl: '',
    pdfUrl: '',
    credentialUrl: '',
    order: 1,
    isPublished: true,
  },
  {
    id: 'naukri-young-turks',
    title: 'Naukri Campus Young Turks 2026 – Certificate of Merit',
    issuer: 'Naukri Campus',
    issueDate: '2026',
    imageUrl: '',
    pdfUrl: '',
    credentialUrl: '',
    order: 2,
    isPublished: true,
  },
  {
    id: 'labmentix-lcat',
    title: 'Labmentix Common Aptitude Test (LCAT) – Certificate of Participation',
    issuer: 'Labmentix',
    issueDate: '2026',
    imageUrl: '',
    pdfUrl: '',
    credentialUrl: '',
    order: 3,
    isPublished: true,
  },
  {
    id: 'simplilearn-ethical-hacking',
    title: 'Ethical Hacking 101: Beginners Guide to Ethical Hacking',
    issuer: 'Simplilearn SkillUP',
    issueDate: 'June 2026',
    imageUrl: '',
    pdfUrl: '',
    credentialUrl: '',
    order: 4,
    isPublished: true,
  },
];

export const DEFAULT_ACHIEVEMENTS = [
  {
    id: 'pragyan-23',
    title: "2nd Position in Pragyan '23 Technical Demonstration",
    description:
      'Awarded 2nd place for technical demonstration and engineering execution at Pragyan ’23.',
    year: '2023',
    order: 1,
    isPublished: true,
  },
  {
    id: 'evolve-workshop',
    title: 'Completed 8-session EVOLVE Technical Workshop',
    description:
      'Successfully completed an intensive 8-session hands-on technical workshop covering modern engineering workflows.',
    year: '2024',
    order: 2,
    isPublished: true,
  },
];

export const DEFAULT_SOCIAL_LINKS = [
  {
    id: 'github',
    platform: 'GitHub',
    label: 'github.com/vishw4ditya',
    url: 'https://github.com/vishw4ditya',
    order: 1,
    isPublished: true,
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    label: 'linkedin.com/in/aditya-vishwakarma-288511292',
    url: 'https://linkedin.com/in/aditya-vishwakarma-288511292',
    order: 2,
    isPublished: true,
  },
  {
    id: 'email',
    platform: 'Email',
    label: 'aditya7526089488@gmail.com',
    url: 'mailto:aditya7526089488@gmail.com',
    order: 3,
    isPublished: true,
  },
  {
    id: 'phone',
    platform: 'Phone',
    label: '+91 9519761670',
    url: 'tel:+919519761670',
    order: 4,
    isPublished: true,
  },
];

export const DEFAULT_SITE_SETTINGS = {
  siteTitle: 'Aditya Vishwakarma — Full-Stack Developer',
  availabilityText: 'AVAILABLE FOR FULL-STACK ROLES & FREELANCE',
  showCustomCursor: true,
  footerTagline: 'Crafted with React, Tailwind CSS, Framer Motion & Firebase.',
  isPublished: true,
};
