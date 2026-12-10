export type ProjectStatus =
  | "Ongoing"
  | "Prototype"
  | "UI/UX Design"
  | "Completed";

export type ProjectCategory =
  | "Full-Stack"
  | "AI / ML"
  | "UI/UX Design"
  | "Hackathon";

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  myRole: string;
  architecture?: string;
  challengesFaced: string[];
  whatILearned: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  category: ProjectCategory;
  categories: ProjectCategory[];
  featured: boolean;
  hasCaseStudy: boolean;
  status: ProjectStatus;
  statusDetail: string;
  technologies: string[];
  keyFeatures: string[];
  githubUrl?: string;
  liveUrl?: string;
  screenshot?: string;
  caseStudy?: ProjectCaseStudy;
}

export const projects: Project[] = [
  {
    id: "campusiq",
    slug: "campusiq",
    title: "CAMPUSIQ – AI-Powered Campus Management System",
    shortTitle: "CAMPUSIQ",
    subtitle: "AI-Powered Campus Management Platform",
    description:
      "An intelligent campus management platform designed to improve academic workflows, student experiences and institutional coordination.",
    category: "Full-Stack",
    categories: ["Full-Stack", "AI / ML"],
    featured: true,
    hasCaseStudy: true,
    status: "Ongoing",
    statusDetail: "Ongoing Academic Mini Project",
    technologies: ["React", "Node.js", "Express.js", "PostgreSQL", "AI Integration"],
    keyFeatures: [
      "Role-Based Access Control",
      "Student Dashboard",
      "Academic Management",
      "AI-Powered Study Assistant",
      "Timetable Generation",
      "Events and Opportunities",
      "Academic Notifications",
    ],
    caseStudy: {
      overview:
        "CAMPUSIQ is an academic mini project aimed at unifying fragmented college workflows—timetables, study resources, event updates, and academic tracking—into a single role-aware web platform.",
      problemStatement:
        "Students and faculty often rely on disconnected portals, spreadsheets, and messaging groups for timetables, notices, and study support, leading to missed updates and inefficient coordination.",
      proposedSolution:
        "A centralized full-stack web application with role-based access control, structured PostgreSQL data modeling, automated timetable generation, and an integrated AI study assistant.",
      myRole:
        "Full-stack developer and UI designer responsible for system architecture, database schema design, frontend dashboard implementation, and AI assistant integration.",
      architecture:
        "React frontend communicating with a Node.js / Express.js REST API, backed by PostgreSQL for relational academic data and an AI API layer for study assistance.",
      challengesFaced: [
        "Designing clean role-based permissions across student, faculty, and admin views.",
        "Structuring timetable generation constraints to avoid scheduling conflicts.",
        "Keeping the interface uncluttered while surfacing multiple academic modules.",
      ],
      whatILearned: [
        "Relational database modeling in PostgreSQL for multi-role academic systems.",
        "Designing modular REST APIs with Express.js.",
        "Balancing feature depth with intuitive dashboard navigation.",
      ],
    },
  },
  {
    id: "krushi-sathi",
    slug: "krushi-sathi",
    title: "Krushi Sathi – AI-Powered Agricultural Assistant",
    shortTitle: "Krushi Sathi",
    subtitle: "Kannada-First Agricultural Technology Platform",
    description:
      "A Kannada-first agricultural technology platform designed to support farmers through intelligent crop advisory, disease identification and market connectivity.",
    category: "AI / ML",
    categories: ["AI / ML", "Hackathon", "Full-Stack"],
    featured: true,
    hasCaseStudy: true,
    status: "Prototype",
    statusDetail: "Hackathon Project / Prototype • SIH 2026 First-Round PPT Selection",
    technologies: [
      "Flutter",
      "Dart",
      "Riverpod",
      "FastAPI",
      "PostgreSQL",
      "Python",
      "Machine Learning",
    ],
    keyFeatures: [
      "AI-Based Crop Disease Detection",
      "Farm Management and Krushi Diary",
      "Weather-Based Advisory",
      "Government Schemes",
      "Human Expert Assistance",
      "Farmer and Buyer Connectivity",
      "Offline-First Experience",
    ],
    caseStudy: {
      overview:
        "Krushi Sathi is a mobile-first agricultural assistant built for regional accessibility, prioritizing Kannada language support and offline-capable workflows for farmers.",
      problemStatement:
        "Many agricultural apps are English-centric, require constant high-speed internet, and scatter disease diagnosis, weather alerts, and market access across separate tools.",
      proposedSolution:
        "A unified Flutter application powered by a FastAPI and PostgreSQL backend, integrating ML-based crop disease detection, a digital Krushi Diary, weather advisories, and direct buyer connectivity.",
      myRole:
        "Contributed to product architecture, backend API integration with FastAPI, and designing accessible Kannada-first user flows.",
      architecture:
        "Flutter + Riverpod mobile client with offline-first local caching, connected to a FastAPI backend serving ML inference endpoints and PostgreSQL storage.",
      challengesFaced: [
        "Designing an intuitive interface for users with varying levels of digital literacy.",
        "Planning offline-first state synchronization for low-connectivity rural areas.",
        "Integrating ML crop disease inference cleanly with fast API response times.",
      ],
      whatILearned: [
        "State management patterns using Riverpod in Flutter.",
        "Building high-performance Python APIs with FastAPI.",
        "Designing inclusive, regional-language-first user experiences.",
      ],
    },
  },
  {
    id: "panchayat-mausam-ai",
    slug: "panchayat-mausam-ai",
    title: "PanchayatMausam AI – Panchayat-Level Weather Intelligence",
    shortTitle: "PanchayatMausam AI",
    subtitle: "Hyperlocal Weather Downscaling & Advisory",
    description:
      "A machine-learning-based solution designed to downscale weather forecasts to Panchayat-level information for agricultural advisory services.",
    category: "AI / ML",
    categories: ["AI / ML", "Hackathon"],
    featured: true,
    hasCaseStudy: true,
    status: "Prototype",
    statusDetail: "Smart India Hackathon 2026 Project / Prototype",
    screenshot: `${import.meta.env.BASE_URL}images/projects/panchayat-mausam-ai.jpg`,
    technologies: [
      "Python",
      "Machine Learning",
      "Geospatial Processing",
      "FastAPI",
      "React",
    ],
    keyFeatures: [
      "Weather Data Processing",
      "Geospatial Analysis",
      "Machine Learning-Based Forecast Downscaling",
      "Panchayat-Level Weather Insights",
      "Agricultural Advisory",
      "Weather Risk Analysis",
    ],
    caseStudy: {
      overview:
        "PanchayatMausam AI focuses on bridging the gap between coarse regional weather forecasts and actionable, hyperlocal insights at the Gram Panchayat level.",
      problemStatement:
        "Standard meteorological forecasts are often aggregated at district or block levels, missing micro-climatic variations that directly impact sowing, irrigation, and crop protection decisions.",
      proposedSolution:
        "A geospatial and machine-learning pipeline that downscales broader weather datasets to Panchayat-level granularity and surfaces risk-aware agricultural advisories via a React dashboard.",
      myRole:
        "Worked on the FastAPI service layer, React visualization interface, and integrating geospatial weather insights into readable advisories.",
      architecture:
        "Python geospatial & ML processing pipeline exposed through FastAPI endpoints and consumed by a React web interface.",
      challengesFaced: [
        "Handling spatial resolution mismatches across weather data sources.",
        "Translating raw meteorological metrics into clear, actionable risk indicators.",
      ],
      whatILearned: [
        "Geospatial data processing fundamentals in Python.",
        "Structuring ML-backed decision support dashboards for non-technical users.",
      ],
    },
  },
  {
    id: "udyogsetu",
    slug: "udyogsetu",
    title: "UDYOGSETU – Digital Workflow & Operations Management System",
    shortTitle: "UDYOGSETU",
    subtitle: "Organizational Workflow & Leave Management",
    description:
      "A digital workflow management solution designed to simplify organizational operations and administrative processes.",
    category: "Hackathon",
    categories: ["Hackathon", "Full-Stack"],
    featured: true,
    hasCaseStudy: true,
    status: "Prototype",
    statusDetail: "Hackathon Project",
    technologies: ["React", "TypeScript", "Node.js", "REST APIs"],
    keyFeatures: [
      "Authentication",
      "Role-Based Access",
      "Leave Management",
      "Workflow Management",
      "Administrative Operations",
    ],
    caseStudy: {
      overview:
        "UDYOGSETU streamlines internal administrative workflows—such as leave requests, approvals, and operational tracking—into a structured digital system.",
      problemStatement:
        "Manual paper-based or ad-hoc messaging workflows for leave approvals and daily operations create delays and lack auditability.",
      proposedSolution:
        "A role-based web platform where employees can submit requests and administrators can review, approve, and track operational status in real time.",
      myRole:
        "Developed frontend workflows, role-based UI views, and structured state handling for administrative operations.",
      challengesFaced: [
        "Implementing clear approval state transitions under hackathon time constraints.",
        "Designing distinct yet consistent views for employees and administrators.",
      ],
      whatILearned: [
        "Rapid prototyping of role-based workflow interfaces.",
        "Coordinating frontend state with structured operational APIs.",
      ],
    },
  },
  {
    id: "bms",
    slug: "business-management-system",
    title: "Business Management System (BMS)",
    shortTitle: "Business Management System",
    subtitle: "Centralized Business Operations Platform",
    description:
      "A business operations management platform designed to manage essential business activities from a centralized system.",
    category: "Full-Stack",
    categories: ["Full-Stack"],
    featured: true,
    hasCaseStudy: false,
    status: "Ongoing",
    statusDetail: "Ongoing Personal Project",
    screenshot: `${import.meta.env.BASE_URL}images/projects/business-management-system.jpg`,
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    keyFeatures: [
      "Inventory Management",
      "Billing Management",
      "Employee Attendance",
      "Financial Management",
      "Business Dashboard",
    ],
  },
  {
    id: "campusos",
    slug: "campusos",
    title: "CampusOS – Student Space UI/UX Redesign",
    shortTitle: "CampusOS",
    subtitle: "Student Academic Interface Redesign",
    description:
      "A redesigned student academic management interface focused on improving accessibility, navigation and the overall student experience.",
    category: "UI/UX Design",
    categories: ["UI/UX Design"],
    featured: true,
    hasCaseStudy: false,
    status: "UI/UX Design",
    statusDetail: "UI/UX Design Project",
    technologies: ["Figma", "Design Systems", "Prototyping", "Wireframing"],
    keyFeatures: [
      "Student Dashboard",
      "Attendance Dashboard",
      "Examination Dashboard",
      "Library Management",
      "Events Dashboard",
      "Student Profile",
      "Activity Dashboard",
    ],
  },
  {
    id: "manufacturing-dashboard",
    slug: "manufacturing-dashboard",
    title: "Manufacturing Dashboard – HackVyuha 2025",
    shortTitle: "Manufacturing Dashboard",
    subtitle: "HackVyuha 2025 National-Level Hackathon",
    description:
      "A dashboard interface developed as part of a national-level hackathon project, focused on clear data presentation and responsive UI development.",
    category: "Hackathon",
    categories: ["Hackathon", "UI/UX Design"],
    featured: false,
    hasCaseStudy: false,
    status: "Completed",
    statusDetail: "HackVyuha 2025 Hackathon Project",
    screenshot: `${import.meta.env.BASE_URL}images/projects/manufacturing-dashboard.jpg`,
    technologies: ["React", "Tailwind CSS", "UI/UX Design", "Data Visualization"],
    keyFeatures: [
      "Led UI design for the operational dashboard",
      "Clear production KPI and data presentation",
      "Responsive interface for shop-floor visibility",
    ],
  },
  {
    id: "personal-portfolio",
    slug: "personal-portfolio",
    title: "Personal Portfolio Website",
    shortTitle: "Personal Portfolio",
    subtitle: "Developer & Designer Portfolio",
    description:
      "A responsive personal portfolio showcasing my development projects, technical skills, achievements and design work.",
    category: "Full-Stack",
    categories: ["Full-Stack", "UI/UX Design"],
    featured: false,
    hasCaseStudy: false,
    status: "Completed",
    statusDetail: "Active Portfolio",
    screenshot: `${import.meta.env.BASE_URL}images/projects/personal-portfolio.jpg`,
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
    keyFeatures: [
      "Responsive multi-section layout",
      "Dynamic project filtering and case study pages",
      "Dark/Light theme support",
      "EmailJS contact integration",
    ],
    githubUrl: "https://github.com/Shreyash1905/Myportfolio",
  },
  {
    id: "irctc-redesign",
    slug: "irctc-redesign",
    title: "IRCTC – Website UI/UX Redesign",
    shortTitle: "IRCTC Redesign",
    subtitle: "Railway Booking Workflow UI/UX Concept",
    description:
      "A frontend and UI/UX redesign concept focused on improving the visual presentation and usability of railway booking workflows.",
    category: "UI/UX Design",
    categories: ["UI/UX Design"],
    featured: false,
    hasCaseStudy: false,
    status: "UI/UX Design",
    statusDetail: "UI/UX Case Study",
    screenshot: `${import.meta.env.BASE_URL}images/projects/irctc-redesign.jpg`,
    technologies: ["Figma", "Prototyping", "UI/UX Design"],
    keyFeatures: [
      "Simplified train search and booking navigation",
      "Cleaner visual hierarchy and typography",
      "Mobile-responsive layout concept",
    ],
  },
  {
    id: "todo-application",
    slug: "todo-application",
    title: "Todo Application",
    shortTitle: "Todo Application",
    subtitle: "Virtual Internship Practice Project",
    description:
      "A task management application developed as part of my internship-related learning and practical development experience.",
    category: "Full-Stack",
    categories: ["Full-Stack"],
    featured: false,
    hasCaseStudy: false,
    status: "Completed",
    statusDetail: "Internship Learning Project",
    technologies: ["React", "JavaScript", "CSS", "Local Storage"],
    keyFeatures: [
      "Task creation, completion, and deletion",
      "Category organization",
      "Local storage persistence",
    ],
  },
  {
    id: "safesphere-ai",
    slug: "safesphere-ai",
    title: "SafeSphere AI – AI-Powered Social Media Safety Assistant",
    shortTitle: "SafeSphere AI",
    subtitle: "Online Safety & Digital Awareness Concept",
    description:
      "An AI-powered conversational assistant concept designed to educate college students about online safety, digital awareness and responsible social media usage.",
    category: "AI / ML",
    categories: ["AI / ML"],
    featured: false,
    hasCaseStudy: false,
    status: "Prototype",
    statusDetail: "Prototype / Concept",
    technologies: ["Python", "AI API Integration", "React"],
    keyFeatures: [
      "Conversational guidance on online safety",
      "Digital awareness prompts for students",
      "Responsible social media usage tips",
    ],
  },
  {
    id: "the-lost-protocol",
    slug: "the-lost-protocol",
    title: "The Lost Protocol – Interactive Technical Treasure Hunt",
    shortTitle: "The Lost Protocol",
    subtitle: "Tech Trek • SparDhaM 2026",
    description:
      "A technology-based treasure hunt experience created for the Tech Trek event at SparDhaM 2026, featuring technical challenges and a 3D representation of the SDMIT campus.",
    category: "Hackathon",
    categories: ["Hackathon", "Full-Stack"],
    featured: false,
    hasCaseStudy: false,
    status: "Completed",
    statusDetail: "SparDhaM 2026 Event Project",
    technologies: ["React", "TypeScript", "Interactive Web"],
    keyFeatures: [
      "Multi-stage technical treasure hunt challenges",
      "Interactive 3D representation of the SDMIT campus",
      "Built for Tech Trek at SparDhaM 2026",
    ],
  },
];
