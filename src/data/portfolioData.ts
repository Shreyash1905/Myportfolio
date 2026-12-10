export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  responsibilities: string[];
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  description: string;
  responsibilities: string[];
}

export interface AchievementItem {
  title: string;
  subtitle: string;
  year: string;
  description: string;
  type: "hackathon" | "internship" | "selection";
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  highlights?: string[];
}

export const personalInfo = {
  name: "SHREYASH SAHUKAR",
  shortName: "Shreyash Sahukar",
  roleBadges: [
    "Software Developer",
    "AI Enthusiast",
    "UI/UX Designer",
    "Technology Enthusiast",
  ],
  headline: "Building Digital Solutions Through Code, Creativity & Innovation.",
  subheadline:
    "I'm a Computer Science and Engineering student interested in software development, artificial intelligence and UI/UX design. I enjoy exploring technologies, building practical projects and turning ideas into useful digital solutions.",
  location: "Karnataka, India",
  email: "helloshreyash0@gmail.com",
  phone: "+91 8660410109",
  github: "https://github.com/Shreyash1905",
  linkedin: "https://www.linkedin.com/in/shreyash-sahukar-6a73b5327/",
  resumeUrl: "", // Placeholder: add resume PDF path in public/ when ready
  aboutParagraphs: [
    "I'm a Computer Science and Engineering student at SDM Institute of Technology, Ujire (2024–2028). I enjoy learning new technologies and applying them to practical projects.",
    "My interests include software development, backend engineering, artificial intelligence and UI/UX design. Through academic projects, personal projects and hackathons, I have explored different areas of technology and learned how to approach real-world problems.",
    "Apart from development, I enjoy collaborating with students, sharing technical knowledge and building a learning environment through student-led initiatives.",
  ],
  currentlyExploring: [
    "Full-stack web architectures with React, TypeScript, and FastAPI",
    "Applied AI & Machine Learning integrations for real-world workflows",
    "Accessible, human-centered UI/UX design systems",
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Core languages used across coursework, algorithms, and application development.",
    skills: ["Java", "C", "C++", "Python", "JavaScript", "TypeScript"],
  },
  {
    title: "Frontend Development",
    description: "Building responsive, accessible, and interactive user interfaces.",
    skills: ["HTML", "CSS", "React", "Tailwind CSS", "Vite"],
  },
  {
    title: "Backend Development",
    description: "Designing structured APIs, authentication, and server-side logic.",
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
  },
  {
    title: "Databases",
    description: "Modeling relational and document data for web and mobile applications.",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Firebase"],
  },
  {
    title: "AI & Machine Learning",
    description: "Integrating ML models and AI APIs into practical software products.",
    skills: ["Python ML Ecosystem", "PyTorch", "TensorFlow", "NLP", "AI API Integration"],
  },
  {
    title: "UI/UX Design",
    description: "Crafting wireframes, interactive prototypes, and cohesive design systems.",
    skills: ["Wireframing", "Prototyping", "Responsive Design", "Design Systems"],
  },
  {
    title: "Tools & Platforms",
    description: "Daily engineering, version control, containerization, and design tools.",
    skills: ["Git", "GitHub", "VS Code", "Docker", "Figma"],
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: "UI/UX Design Intern",
    company: "Hyperionyx Technologies",
    period: "November 2024 – December 2024",
    responsibilities: [
      "Designed responsive web interfaces using Figma.",
      "Created reusable UI components to maintain visual consistency.",
      "Worked on usability and user experience improvements across workflows.",
      "Collaborated with development teams to align design specifications with implementation.",
    ],
  },
];

export const leadershipActivities: LeadershipItem[] = [
  {
    role: "Founder & Student Coordinator",
    organization: "Technology & Innovation Student Association (TISA)",
    period: "2024 – Present",
    description:
      "Founded and coordinate a student-led technical community focused on practical learning, project development, technical exposure and innovation.",
    responsibilities: [
      "Organizing technical learning sessions and peer workshops.",
      "Encouraging project-based learning among students.",
      "Supporting collaborative development across teams.",
      "Promoting technical knowledge sharing within the campus.",
      "Planning technical activities and student-led events.",
    ],
  },
];

export const achievements: AchievementItem[] = [
  {
    title: "Smart India Hackathon 2026",
    subtitle: "Krushi Sathi — First-Round PPT Selection",
    year: "2026",
    description:
      "Selected in the first-round PPT evaluation for Krushi Sathi, an AI-powered Kannada-first agricultural assistant, alongside developing PanchayatMausam AI.",
    type: "selection",
  },
  {
    title: "WAVE 3.0",
    subtitle: "National-Level Hackathon Participation",
    year: "2026",
    description:
      "Participated in the WAVE 3.0 national-level hackathon, collaborating under time constraints to build and present a working technical solution.",
    type: "hackathon",
  },
  {
    title: "HackVyuha 2025",
    subtitle: "National-Level Hackathon — Manufacturing Dashboard",
    year: "2025",
    description:
      "Participated in HackVyuha 2025 and led the UI/UX design and interface development for the Manufacturing Dashboard project.",
    type: "hackathon",
  },
  {
    title: "UI/UX Design Internship",
    subtitle: "Hyperionyx Technologies",
    year: "2024",
    description:
      "Completed a UI/UX Design Internship focused on responsive web interfaces, reusable Figma components, and usability improvements.",
    type: "internship",
  },
];

export const educationList: EducationItem[] = [
  {
    degree: "B.E. in Computer Science and Engineering",
    institution: "SDM Institute of Technology",
    location: "Ujire, Karnataka",
    period: "2024 – 2028",
    status: "Pursuing",
    highlights: [
      "Focusing on software engineering, data structures, backend systems, and applied AI.",
      "Active participant in national-level hackathons and student-led technical initiatives.",
    ],
  },
  {
    degree: "Pre-University Course (PUC) — PCMB",
    institution: "NPS PU College",
    location: "Kalaburagi, Karnataka",
    period: "2022 – 2024",
    status: "Completed",
  },
];
