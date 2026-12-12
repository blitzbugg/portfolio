export const personalInfo = {
  name: "Ananthapadmanabhan",
  role: "Full-Stack & App Developer",
  summary: "Full-stack engineer and app developer passionate about building scalable, production-ready web and mobile applications. Experienced with MERN Stack, Next.js, React Native, TypeScript, PostgreSQL, MongoDB, and modern development patterns. Currently pursuing MCA with focus on system design and architecture.",
  socials: {
    github: "https://github.com/blitzbugg",
    linkedin: "https://www.linkedin.com/in/ananthapadmanabhan-m/",
    medium: "https://medium.com/@blitzbugg",
  }
};

export const experience = [
  {
    company: "Freelance",
    role: "Full Stack Developer",
    period: "2025 – Present",
    description: "Engineered and maintained end-to-end web applications for clients, overseeing the full SDLC from initial schema design to production deployment. Configured production Linux VPS infrastructure with NGINX reverse proxy.",
  }
];

export const projects = [
  {
    title: "School CMS – Sree Narayana Public School 🏫",
    description:
      "Built and delivered a full institutional website and admin panel for a school in Kerala, featuring a custom frontend, Payload CMS administration, and a structured PostgreSQL backend for streamlined content management.",
    tech: ["Next.js", "Payload CMS", "PostgreSQL", "NGINX"],
    link: "https://www.snpskizhavoor.org/",
    github: "https://github.com/blitzbugg/snpc-client",
    category: "Web Apps",
  },
  {
    title: "School CMS – Sree Budha Central School 🏫",
    description:
      "Built a full institutional website and admin panel for a CBSE school in Kerala, enabling efficient content management with a structured PostgreSQL schema.",
    tech: ["Next.js", "Payload CMS", "PostgreSQL", "NGINX"],
    link: "https://sbcs.edu.in",
    github: "https://github.com/blitzbugg/school-cms",
    category: "Web Apps",
  },
  {
    title: "PropEase 🏠",
    description:
      "A complete real estate platform with authentication, property listings, advanced filtering, and an integrated chat system for direct user communication.",
    tech: ["React", "Node.js", "MongoDB", "Socket.IO"],
    link: "https://prop-ease-beryl.vercel.app/",
    github: "https://github.com/blitzbugg/propease",
    category: "Web Apps",
  },
  {
    title: "Ezhuth 📝",
    description:
      "Real-time collaborative whiteboard with WebSocket synchronization and optimized dual-canvas rendering for smooth multi-user interaction.",
    tech: ["React", "Node.js", "Socket.IO", "Canvas API"],
    link: "https://ezhuth.vercel.app",
    github: "https://github.com/blitzbugg/ezhuth",
    category: "Web Apps",
  },
  {
    title: "Kerala Decides 2026 👆",
    description:
      "Platform for comparing election manifestos of Kerala political parties with a clean UI and structured data visualization.",
    tech: ["React", "Vite", "Tailwind CSS"],
    link: "https://kerala-decides.vercel.app/",
    github: "https://github.com/blitzbugg/kerala-decides",
    category: "Web Apps",
  },
  {
    title: "HMS 🏥",
    description:
      "Hospital Management System with role-based access and responsive dashboard interfaces.",
    tech: ["PHP", "MySQL", "Bootstrap"],
    link: "",
    github: "https://github.com/blitzbugg/hms",
    category: "Web Apps",
  },
  {
    title: "Appukuttan Music Bot 🎵",
    description:
      "Discord music bot with Spotify integration and personalized song recommendations.",
    tech: ["Go", "Discord API", "Spotify API"],
    link: "https://discord.com/oauth2/authorize?client_id=1344338845126230036",
    github: "https://github.com/blitzbugg/appukuttan-bot",
    category: "Bots",
  },
  {
    title: "Kuripp 📒",
    description:
      "Minimal offline-first desktop app combining todo management and note-taking, built with Electron and React with local data storage for complete privacy.",
    tech: ["Electron", "React", "Vite", "Zustand", "Tailwind CSS"],
    link: "https://kuripp.vercel.app/",
    github: "https://github.com/blitzbugg/kuripp",
    category: "Apps",
  },
  {
    title: "LunaFlow 🌸",
    description:
      "Modern period tracking application designed for privacy and ease. Features smart calendar tracking, daily symptom logging, cycle insights, and discreet reminders with a serene, minimalist design.",
    tech: ["Expo", "React Native", "TypeScript", "Zustand"],
    link: "https://lunaflow.in",
    github: "https://github.com/blitzbugg/luna-flow",
    category: "Apps",
  },
  {
    title: "pkgsafe 🔐",
    description:
      "Lightweight VS Code extension that monitors package.json for known security vulnerabilities in real-time. Combines npm Advisory API and OSV.dev for comprehensive threat detection with zero clutter—blazing fast scans and contextual hovers on demand.",
    tech: ["JavaScript", "VS Code API", "npm Advisory API", "OSV.dev", "VScode Extension"],
    link: "https://marketplace.visualstudio.com/items?itemName=AnanthapadmanabhanM.pkgsafe",
    github: "https://github.com/blitzbugg/pkgsafe",
    category: "Tools",
  },
  {
    title: "Nudge 🦦",
    description:
      "A simple, friendly habit tracker app designed to help users build better habits one day at a time. Features daily habit tracking, streak counters, progress visualization, and a local-first offline-capable architecture with no account required.",
    tech: ["React Native", "Expo", "TypeScript", "SQLite", "React Native Reanimated"],
    link: "https://nudge-web-five.vercel.app/",
    github: "https://github.com/blitzbugg/nudge",
    category: "Apps",
  },
  {
    title: "SafePhP 🔒",
    description:
      "Local-first security checks for PHP projects inside VS Code. It reports what it can observe about PHP runtime versions, advisory-relevant configuration, Composer dependencies and a small set of risky source patterns — with the source of every observation named.",
    tech: ["PHP", "VS Code API", "Composer", "Static Analysis"],
    link: "https://github.com/blitzbugg/SafePHP",
    github: "https://github.com/blitzbugg/SafePHP",
    category: "Tools",
  }
];

// Fixed display order for project categories on the Projects page
export const projectCategoryOrder = ["Web Apps", "Apps", "Bots", "Tools"] as const;

export const skills = {
  frontend: [
    "HTML5",
    "CSS3",
    "JavaScript (ES6+)",
    "TypeScript",
    "React",
    "React Hooks",
    "Next.js (App Router & Pages Router)",
    "Astro",
    "Vite",
    "Tailwind CSS",
    "Bootstrap",
    "Canvas API",
    "Responsive Design",
    "Performance Optimization"
  ],
  mobile: [
    "React Native",
    "Expo",
    "React Native Reanimated",
    "Expo Router",
    "Cross-platform Development",
    "Mobile Performance",
    "Native Module Integration"
  ],
  backend: [
    "Node.js",
    "Express.js",
    "RESTful API Design",
    "GraphQL",
    "Socket.IO",
    "Middleware & Authentication",
    "Error Handling",
    "Prisma ORM",
    "Sequelize",
    "Payload CMS",
    "PHP",
    "Go",
  ],
  database: [
    "MongoDB",
    "PostgreSQL",
    "MySQL",
    "SQLite",
    "Database Design",
    "Query Optimization",
    "Schema Migration"
  ],
  tools: [
    "Git & GitHub",
    "Linux (Alma Linux)",
    "NGINX",
    "Docker",
    "Postman",
    "VS Code",
    "Development Environment Setup",
    "Package Managers (npm, yarn)"
  ],
  soft: [
    "Clean Code Principles",
    "Version Control",
    "Problem Solving",
    "Debugging & Troubleshooting",
    "Documentation",
    "Collaborative Development"
  ]
};

export const education = [
  {
    degree: "MCA",
    institution: "Mar Athanasios College For Advanced Studies (MACFAST)",
    period: "2025–2027",
    description: "Currently pursuing Master of Computer Applications with focus on system design and advanced backend architecture.",
  },
  {
    degree: "BCA",
    institution: "Kristu Jyoti College of Management and Technology",
    period: "Graduated 2025",
    description: "Successfully completed Bachelor of Computer Applications.",
  },
  {
    degree: "Class 12",
    institution: "NSS Higher Secondary School, Perunna",
    period: "Graduated 2022",
    description: "Completed higher secondary education with a focus on computer science and mathematics.",
  },
  {
    degree: "Class 10",
    institution: "NSS Boys School, Perunna",
    period: "Graduated 2020",
    description: "Completed class 10 with excellent academic performance.",
  }
];

export const certifications = [
  {
    title: "Cloud Computing Engineering",
    issuer: "FutureSkills Prime",
    authority: "IT-ITeS SSC Nasscom",
    date: "31 August 2026",
    description:
      "Certificate program in Cloud Computing Engineering (Azure / AWS), aligned to competency standards developed by the IT-ITeS Sector Skills Council in collaboration with industry and government.",
    file: "/certificates/cloud-computing.pdf",
  },
  {
    title: "Database Management System",
    issuer: "NPTEL",
    authority: "IIT Kharagpur",
    date: "31 July 2026",
    description: "Certificate program in Database Management System, covering fundamental concepts and practical applications.",
    file: "/certificates/DBMS.pdf",
  },
  {
    title: "IT Industry Practice Program",
    issuer: "Faith Infotech Academy",
    authority: "Technopark, Trivandrum",
    date: "May 23 2026",
    description: "Completed IT Industry Practice Program, gaining hands-on experience in real-world software development practices.",
    file: "/certificates/faith.pdf",
  },
  {
    title: "2nd Place – State Level Hackathon",
    issuer: "IEDC (Authentic Techmasters)",
    authority: "Inovus Labs IEDC",
    date: "14 February 2026",
    description: "Secured 2nd place in a state-level hackathon by developing a innovative technical solution under time constraints.",
    file: "/certificates/hackathon.pdf",
  },
  {
    title: "Resource Person - Workshop on web design and development",
    issuer: "IQAC, Kristu Jyoti College of Management and Technology",
    authority: "Kristu Jyoti College of Management and Technology",
    date: "5 April 2023",
    description: "Served as a resource person for a workshop on web design and development, sharing knowledge and expertise with participants.",
    file: "/certificates/workshop.pdf",
  }
];

export const achievements = [
  {
    title: "2nd Place – State Level Hackathon",
    issuer: "IEDC (Authentic Techmasters)",
    date: "",
    description: "Ranked second in a state-level hackathon by designing and delivering a high-impact technical solution within a competitive, time-constrained environment."
  },
  {
    title: "Technical Head",
    issuer: "National Service Scheme (NSS)",
    date: "",
    description: "Led and managed technical initiatives, overseeing execution of projects and guiding team members in development-related activities."
  }
];