/**
 * Portfolio Data File for Rakshitha S.
 * Easily editable central data source for personal details, projects, skills, education, and links.
 */

export const personalData = {
  name: "Rakshitha S.",
  initials: "RS",
  role: "AI & Technology Enthusiast",
  title: "AI & Technology Enthusiast | Aspiring Full-Stack Developer & AI Developer",
  statusBadge: "Open to Learning, Collaboration & Opportunities",
  headline: "Hi, I'm Rakshitha S.",
  animatedPhrases: [
    "AI & Technology Enthusiast.",
    "Aspiring Full-Stack Developer.",
    "Aspiring AI Developer.",
    "Creative Problem Solver."
  ],
  tagline: "Building Intelligent Solutions Through Code, Creativity, and Curiosity.",
  supportingTagline: "Exploring AI. Engineering Ideas. Creating Impact.",
  bio: "I am a student and technology enthusiast passionate about programming, artificial intelligence and software development. My goal is to become a Full-Stack Developer and AI Developer. I enjoy learning new technologies and building practical projects.",

  aboutStory: [
    "I am Rakshitha S., a student and technology enthusiast passionate about programming, artificial intelligence and software development.",
    "I am currently in my Second Year pursuing a B.Tech in Computer Science and Engineering (Artificial Intelligence and Machine Learning) at REVA University, Bengaluru.",
    "My goal is to become a Full-Stack Developer and AI Developer. I enjoy learning new technologies and building practical projects.",
    "Through academic learning, hands-on full-stack and AI projects, and continuous coding practice, I am strengthening my foundations across programming, backend systems, databases, and modern web applications."
  ],

  personalValues: [
    {
      id: "val-1",
      number: "01",
      title: "Continuous Learning",
      description: "Constantly expanding knowledge in artificial intelligence, machine learning, modern full-stack web frameworks, and core programming through deliberate practice.",
      accent: "from-violet-500/20 to-indigo-500/10"
    },
    {
      id: "val-2",
      number: "02",
      title: "Creative Problem Solving",
      description: "Approaching engineering challenges with analytical clarity, breaking complex problems down into clean, modular, and maintainable components.",
      accent: "from-sky-500/20 to-blue-500/10"
    },
    {
      id: "val-3",
      number: "03",
      title: "Building Real-World Solutions",
      description: "Focusing on practical impact by developing applications that combine reliable backend architecture, intuitive interfaces, and intelligent capabilities.",
      accent: "from-purple-500/20 to-pink-500/10"
    }
  ],

  contact: {
    email: "thulasisrinivas2007@gmail.com",
    github: "https://github.com/thulasisrinivas2007-sys",
    linkedin: "https://www.linkedin.com/in/rakshitha-s-971763384/",
    location: "Bengaluru, Karnataka, India",
    availability: "Available for Learning, Collaboration & Opportunities"
  },

  resume: {
    fileName: "Rakshitha_S_Resume.pdf",
    url: "/assets/aistudio/Rakshitha_S_Resume_dada61b8.pdf"
  },

  academicMetrics: [
    { label: "Academic Standing", value: "2nd Year", detail: "REVA University" },
    { label: "Core Focus", value: "AI & Full-Stack", detail: "CS Engineering" },
    { label: "Class 10 (2022–2023)", value: "Completed", detail: "St Antony Girls School" },
    { label: "Certifications", value: "4", detail: "Wadhwani, IBM, Python & Udemy" }
  ]
};

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Goals", href: "#goals" },
  { name: "Contact", href: "#contact" }
];

export const skillsData = {
  categories: [
    {
      id: "languages",
      title: "Programming",
      description: "Core programming languages for problem-solving, software development, and AI exploration.",
      skills: [
        { name: "C", type: "secondary", icon: "Cpu", note: "Foundations & Structured Programming" },
        { name: "Python", type: "primary", icon: "Code2", note: "AI, Data Science & Scripting" },
        { name: "Java", type: "secondary", icon: "Binary", note: "Object-Oriented Programming" },
        { name: "JavaScript", type: "primary", icon: "Terminal", note: "Modern ES6+ & Web Logic" }
      ]
    },
    {
      id: "frontend",
      title: "Frontend",
      description: "Modern component-driven web user interfaces with responsive design and strong typing.",
      skills: [
        { name: "HTML", type: "base", icon: "Globe", note: "Semantic Web Structure" },
        { name: "CSS", type: "base", icon: "Palette", note: "Responsive Layouts & Styling" },
        { name: "React", type: "highlight", icon: "Boxes", note: "Components, Hooks & SPAs" },
        { name: "TypeScript", type: "primary", icon: "Code", note: "Type-Safe Frontend & App Logic" }
      ]
    },
    {
      id: "backend",
      title: "Backend",
      description: "Server-side runtime and API development for full-stack web applications.",
      skills: [
        { name: "Node.js", type: "primary", icon: "Server", note: "Server-Side JavaScript Runtime" },
        { name: "Express", type: "primary", icon: "Workflow", note: "REST APIs & Middleware Routing" }
      ]
    },
    {
      id: "database",
      title: "Database",
      description: "Data persistence, document modeling, and managed backend database platforms.",
      skills: [
        { name: "MongoDB", type: "primary", icon: "Database", note: "NoSQL Document Database" },
        { name: "Supabase", type: "highlight", icon: "Flame", note: "Postgres, Auth & Realtime APIs" }
      ]
    },
    {
      id: "tools",
      title: "Tools",
      description: "Development environments, version control, and AI-assisted build workflows.",
      skills: [
        { name: "Git", type: "primary", icon: "GitBranch", note: "Version Control & Branching" },
        { name: "GitHub", type: "primary", icon: "Github", note: "Repositories & Collaboration" },
        { name: "Google AI Studio", type: "interest", icon: "Sparkles", note: "AI Prototyping & Prompting" },
        { name: "Google Antigravity", type: "interest", icon: "Network", note: "AI-Assisted Development" },
        { name: "VS Code", type: "secondary", icon: "Laptop", note: "Primary Code Editor" }
      ]
    },
    {
      id: "interests",
      title: "Areas of Interest",
      description: "Core domains guiding academic learning and practical software projects.",
      skills: [
        { name: "Artificial Intelligence", type: "interest", icon: "Brain", note: "Intelligent Systems & Concepts" },
        { name: "Machine Learning", type: "interest", icon: "LineChart", note: "Data Analysis & Modeling" },
        { name: "Full-Stack Development", type: "interest", icon: "Layers", note: "End-to-End Web Applications" },
        { name: "Software Engineering", type: "interest", icon: "DatabaseZap", note: "Clean Architecture & Problem Solving" }
      ]
    }
  ]
};

export const projectsData = [
  {
    id: "dolist",
    title: "DoList – To-Do Application",
    category: "Productivity Web App",
    description: "A task management application for organizing daily tasks.",
    fullDescription: "A task management application designed for organizing daily tasks, prioritizing activities, and tracking completion cleanly in a structured workflow.",
    technologies: ["React", "JavaScript", "HTML", "CSS"],
    codeUrl: "",
    demoUrl: "",
    featured: true,
    highlights: [
      "Create, organize, and track daily tasks efficiently",
      "Clear status management for pending and completed items",
      "Responsive layout tailored for desktop and mobile productivity"
    ]
  },
  {
    id: "inkwell",
    title: "Inkwell – Full-Stack Blog Application",
    category: "Full-Stack Web App",
    description: "A blogging platform with create, read, update and delete functionality.",
    fullDescription: "A full-stack blogging platform built with full create, read, update, and delete (CRUD) capabilities for authoring, browsing, editing, and managing blog posts.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    codeUrl: "",
    demoUrl: "",
    featured: true,
    highlights: [
      "Complete Create, Read, Update, and Delete (CRUD) post management",
      "Backend API powered by Node.js and Express",
      "Persistent blog content storage backed by MongoDB"
    ]
  },
  {
    id: "neural-city",
    title: "Neural City – AI-Powered Smart City Project",
    category: "AI & Digital Twin Concept",
    description: "An AI-powered urban infrastructure digital twin concept.",
    fullDescription: "An AI-powered urban infrastructure digital twin concept exploring intelligent city monitoring, urban data insights, and connected infrastructure modeling.",
    technologies: ["AI / ML", "TypeScript", "React", "Google AI Studio"],
    codeUrl: "",
    demoUrl: "",
    featured: true,
    highlights: [
      "AI-powered urban infrastructure digital twin concept",
      "Structured visualization of smart-city systems and telemetry",
      "Explores applying artificial intelligence to urban infrastructure challenges"
    ]
  },
  {
    id: "ipl-booking",
    title: "IPL Ticket Booking Application",
    category: "Full-Stack Web App",
    description: "Features include viewing upcoming IPL matches, selecting teams and matches, choosing seats, booking tickets and viewing booking confirmation.",
    fullDescription: "An interactive IPL Ticket Booking Application allowing users to browse upcoming IPL matches, select teams and matches, choose stadium seats, book tickets, and view instant booking confirmation.",
    technologies: ["React", "Vite", "React Router", "Supabase", "JavaScript"],
    codeUrl: "https://github.com/thulasisrinivas2007-sys/ipl-ticket-booking",
    demoUrl: "https://thulasisrinivas2007-sys.github.io/ipl-ticket-booking",
    featured: true,
    highlights: [
      "View upcoming IPL matches and select favorite teams and fixtures",
      "Interactive stadium seat selection and ticket booking flow",
      "Clear booking confirmation summary powered by Supabase"
    ]
  },
  {
    id: "streichlab-audio",
    title: "StreichLab Tactical Audio",
    category: "Audio Engineering & Cyberpunk UI",
    description: "A cyberpunk-themed prank soundboard and audio toolkit complete with mock OS crash scenarios and stealth timers.",
    fullDescription: "An immersive tactical audio control unit featuring realistic cybernetic frequency visualizers, dynamic waveform tracking, custom audio filters, and simulated operating system event triggers. Designed with high-precision UI inspired by tactical military consoles.",
    technologies: ["TypeScript", "Audio", "Cyberpunk UI"],
    codeUrl: "https://github.com/thulasisrinivas2007-sys/streichlab-tactical-audio",
    demoUrl: "https://thulasisrinivas2007-sys.github.io/streichlab-tactical-audio",
    featured: false,
    highlights: [
      "Custom audio synthesizer & waveform canvas renderers",
      "Interactive stealth timer & trigger sound triggers",
      "Obsidian cyber-deck user interface with tactile controls"
    ]
  },
  {
    id: "campus-sports-app",
    title: "Campus Sports App",
    category: "Campus Web Application",
    description: "Interactive web application for campus sports management and tracking.",
    fullDescription: "A centralized sports event coordination portal for collegiate athletics. Enables student teams to track tournament brackets, live scores, match fixtures, and athletic statistics across campus tournaments.",
    technologies: ["JavaScript", "React", "Web App"],
    codeUrl: "https://github.com/thulasisrinivas2007-sys/campus-sports-app",
    demoUrl: "https://thulasisrinivas2007-sys.github.io/campus-sports-app",
    featured: false,
    highlights: [
      "Live tournament bracket visualizer with knockout tracking",
      "Campus athletic department schedule coordinator",
      "Dynamic team standings and match result recording"
    ]
  },
  {
    id: "pixelcraft-studio",
    title: "PixelCraft Studio",
    category: "Creative Frontend Architecture",
    description: "A multi-page frontend studio project built with clean web architecture.",
    fullDescription: "An elegant design and digital media showcase platform engineered with strict semantic web standards, responsive layout mathematics, micro-interactions, and multi-page routing.",
    technologies: ["HTML", "CSS", "Web Design"],
    codeUrl: "https://github.com/thulasisrinivas2007-sys/pixelcraft-studio",
    demoUrl: "https://thulasisrinivas2007-sys.github.io/pixelcraft-studio",
    featured: false,
    highlights: [
      "Modular multi-page responsive layout hierarchy",
      "Custom CSS keyframe choreography and transition timing",
      "Strict semantic HTML5 structure with zero bloat"
    ]
  },
  {
    id: "2d-graphics-editor",
    title: "2D Graphics Editor",
    category: "Canvas & Interactive Graphics",
    description: "A lightweight 2D graphics and drawing application.",
    fullDescription: "A browser-based vector and raster canvas editor providing freehand sketching, geometric shape generation, layer brush sizing, color palettes, and export capabilities without third-party heavy dependencies.",
    technologies: ["JavaScript", "Canvas", "Graphics"],
    codeUrl: "https://github.com/thulasisrinivas2007-sys/2d-graphics-editor",
    demoUrl: "https://thulasisrinivas2007-sys.github.io/2d-graphics-editor",
    featured: false,
    highlights: [
      "HTML5 Canvas 2D context manipulation algorithms",
      "Custom stroke smoothing and color palette controls",
      "One-click PNG raster export with high resolution fidelity"
    ]
  },
  {
    id: "e-portfolio",
    title: "E-Portfolio & Personal Portfolio",
    category: "Personal Brand & Web Showcase",
    description: "Responsive developer portfolio showcase applications built to display projects and technical skills.",
    fullDescription: "Modern interactive portfolio interfaces designed to represent engineering capabilities, certifications, and academic progress with clean typography, high readability, and smooth transitions.",
    technologies: ["HTML", "CSS", "React"],
    codeUrl: "https://github.com/thulasisrinivas2007-sys",
    demoUrl: "https://thulasisrinivas2007-sys.github.io",
    featured: false,
    highlights: [
      "Component-based architecture with clean props separation",
      "Fluid responsive layout tested across 390px, 768px, and 1440px",
      "Accessible keyboard navigation and focus management"
    ]
  },
  {
    id: "spaceslot",
    title: "SpaceSlot – Smart Classroom Availability Finder",
    category: "Full-Stack Web App",
    description: "SpaceSlot is a web-based classroom availability finder designed to simplify classroom management in educational institutions.",
    fullDescription: "SpaceSlot is a web-based classroom availability finder designed to simplify classroom management in educational institutions. It helps administrators, faculty, and students identify available classrooms based on timetable schedules, reducing manual timetable checking and room allocation conflicts.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Supabase",
      "Vite",
      "Render",
      "Git & GitHub"
    ],
    codeUrl: "https://github.com/Pooja192007/SpaceSlot",
    demoUrl: "https://spaceslot.onrender.com",
    featured: true,
    highlights: [
      "Room Availability",
      "Timetable Management",
      "Conflict Detection",
      "Shared Facility Notices",
      "Conflict Resolution",
      "Role-Based Login (Admin, Faculty, Students)",
      "Admin Email OTP Verification"
    ]
  }
];

export const educationData = {
  degree: "Bachelor of Technology (B.Tech)",
  branch: "Computer Science and Engineering",
  specialization: "Artificial Intelligence and Machine Learning",
  institution: "REVA University",
  location: "Bengaluru, Karnataka, India",
  currentStatus: "Second Year",
  period: "Second Year",
  description: "Developing a strong foundation in programming, software engineering, algorithms, full-stack development, and artificial intelligence through coursework and practical projects.",
  keyCoursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming (Python/C/Java)",
    "Database Management Systems",
    "Foundations of Artificial Intelligence",
    "Discrete Mathematics & Logic",
    "Computer Organization & Architecture",
    "Software Engineering Principles"
  ],
  schoolEducation: {
    institution: "St Antony Girls School",
    level: "Class 10",
    period: "Academic Year 2022–2023",
    description: "Completed Class 10 schooling during the 2022–2023 academic year, building strong analytical and foundational academic skills."
  },
  achievements: [
    {
      title: "Abacus Certificate",
      detail: "Certified achievement in Abacus mental arithmetic and rapid calculation."
    }
  ],
  academicHighlights: [
    { title: "Current Degree", detail: "B.Tech CSE (Artificial Intelligence and Machine Learning)" },
    { title: "Academic Year", detail: "Second Year – REVA University" },
    { title: "Class 10 (2022–2023)", detail: "St Antony Girls School" }
  ]
};

export const certificationsData = [
  {
    id: "cert-1",
    title: "Innovation and Entrepreneurship",
    organization: "Wadhwani Foundation",
    credentialId: "Wadhwani Foundation",
    skillsLearned: ["Design Thinking", "Problem Validation", "Prototyping", "Entrepreneurship"],
    verificationUrl: "https://www.wadhwanifoundation.org/verify",
    verified: true,
    summary: "Comprehensive program covering customer discovery, lean canvas methodologies, innovation frameworks, and sustainable technological solutions."
  },
  {
    id: "cert-2",
    title: "Data Science and Data Analysis Using Python",
    organization: "IBM",
    credentialId: "IBM",
    skillsLearned: ["Data Wrangling", "Pandas", "NumPy", "Statistical Analysis", "Data Visualization"],
    verificationUrl: "https://www.credly.com/org/ibm",
    verified: true,
    summary: "Hands-on data analytics certification covering data manipulation pipelines, exploratory data analysis, and predictive modeling using standard Python data science libraries."
  },
  {
    id: "cert-3",
    title: "Programming, Data Structures, and Algorithms Using Python",
    organization: "Technical Certification",
    credentialId: "Python & DSA",
    skillsLearned: ["Algorithm Analysis", "Recursive Problem Solving", "Graph Algorithms", "Data Structures"],
    verificationUrl: "",
    verified: true,
    summary: "In-depth algorithmic study of data structures, sorting algorithms, greedy strategies, dynamic programming, and computational complexity in Python."
  },
  {
    id: "cert-4",
    title: "Data Science",
    organization: "Udemy",
    credentialId: "Udemy",
    skillsLearned: ["Data Science", "Python", "Data Analysis", "Machine Learning Foundations"],
    verificationUrl: "",
    verified: true,
    summary: "Practical data science certification covering data analysis workflows, statistical reasoning, and foundational machine learning concepts."
  }
];

export const goalsData = [
  {
    id: "goal-1",
    title: "Become a Skilled Full-Stack & AI Developer",
    status: "Primary Goal",
    category: "Career Horizon",
    description: "Combine full-stack web engineering with artificial intelligence to build intelligent, end-to-end software applications."
  },
  {
    id: "goal-2",
    title: "Deepen Knowledge of AI & Machine Learning",
    status: "Active Focus",
    category: "Core AI",
    description: "Master foundational machine learning concepts, neural networks, and applied AI tools to construct meaningful predictive solutions."
  },
  {
    id: "goal-3",
    title: "Strengthen Programming & Problem Solving",
    status: "Daily Practice",
    category: "Algorithms",
    description: "Sharpen skills across C, Python, Java, and JavaScript while mastering data structures and algorithmic efficiency."
  },
  {
    id: "goal-4",
    title: "Develop Practical Full-Stack Applications",
    status: "Engineering",
    category: "Full-Stack",
    description: "Build scalable applications with React, TypeScript, Node.js, Express, MongoDB, and Supabase."
  },
  {
    id: "goal-5",
    title: "Build Meaningful AI-Powered Projects",
    status: "Next Horizon",
    category: "Applied AI",
    description: "Create practical applications that address real-world challenges using modern AI workflows and software craftsmanship."
  },
  {
    id: "goal-6",
    title: "Participate in Hackathons & Tech Initiatives",
    status: "Ongoing Goal",
    category: "Community",
    description: "Collaborate with peers in hackathons, open-source projects, and university technology initiatives."
  },
  {
    id: "goal-7",
    title: "Continuous Learning Through Hands-On Code",
    status: "Continuous",
    category: "Craftsmanship",
    description: "Continuously explore new technologies, refactor codebases, and grow through practical software building."
  }
];
