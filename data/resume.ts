// ─── Resume Data: Akisha Mary ────────────────────────────────────────────────

export const personalInfo = {
  name: "Akisha Mary",
  title: "Lead Engineer",
  tagline: "Building scalable, high-performance web experiences that ship fast and last.",
  email: "anjujm132@gmail.com",
  phone: "+91 9751218216",
  linkedin: "https://linkedin.com/in/akisha-mary",
  github: "https://github.com/akisha-mary",
  yearsOfExperience: 8,
  location: "India",
};

export const aboutSummary = `Lead Engineer with over 8 years of experience designing and building high-performance, 
scalable web applications across product companies and consulting engagements. Specialised in React ecosystem 
architecture, system design, and frontend performance — while staying hands-on with Node.js API development. 
I've led cross-functional teams, established engineering best practices, and consistently delivered measurable 
impact: faster load times, cleaner codebases, and better user experiences.`;

export const skills = {
  frontend: [
    { name: "React", level: 95 },
    { name: "Next.js", level: 70 },
    { name: "TypeScript", level: 90 },
    { name: "Angular", level: 80 },
    { name: "Redux / Zustand / NgRx", level: 80 },
    { name: "Tailwind CSS", level: 80 },
    { name: "React Query", level: 70 },
    { name: "Styled Components", level: 80 },
  ],
  backend: [
    { name: "Node.js", level: 80 },
    { name: "Express.js", level: 70 },
    { name: "TypeORM", level: 70 },
    { name: "PostgreSQL", level: 70 },
    { name: "MongoDB", level: 70 },
    { name: "RESTful APIs", level: 90 },
  ],
  tools: [
    { name: "Git & GitHub", level: 90 },
    { name: "Docker", level: 70 },
    { name: "CI/CD Pipelines", level: 70 },
    { name: "Jest / RTL / Vitest", level: 80 },
    { name: "Google Gemini AI", level: 70 },
    { name: "GitHub Copilot", level: 80 },
    { name: "Figma", level: 70 },
  ],
};

export interface Project {
  id: string;
  title: string;
  company: string;
  period: string;
  problem: string;
  solution: string;
  impact: string[];
  techStack: string[];
  github?: string;
  live?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "armada",
    title: "Armada Management Console",
    company: "QBurst Technologist",
    period: "2021 – Present",
    problem:
      "Infrastructure and service teams were managing assets across disconnected tools, creating operational blind spots and slowing down incident response.",
    solution:
      "Led frontend development of a unified management console that consolidates asset, service, and infrastructure management into a single, performant interface. Designed scalable UI architecture from Figma specs, implemented Redux for global state, and integrated RESTful APIs via Axios.",
    impact: [
      "Reduced context-switching for ops teams by ~60% by unifying 3 disparate tools",
      "Improved code review throughput through structured peer review processes",
      "Boosted test coverage via React Testing Library unit tests",
    ],
    techStack: ["React", "TypeScript", "Redux", "Axios", "React Testing Library", "REST APIs", "Figma"],
    featured: true,
  },
  {
    id: "iams",
    title: "IAMS — Identity & Access Management System",
    company: "QBurst Technologist",
    period: "2022 – 2023",
    problem:
      "The existing access management UI was fragmented across modules, leading to inconsistent UX and high cognitive load for administrators managing enterprise-scale permissions.",
    solution:
      "Led the frontend team — assigned tasks, managed delivery timelines, and conducted code reviews. Rebuilt the UI with MUI + Styled Components, enforcing design consistency across 15+ admin modules. Adopted Zustand and React Context for lean, predictable state management.",
    impact: [
      "Led a team of 5 frontend engineers; zero missed sprint deadlines",
      "Implemented responsive design across all admin workflows",
      "Cut component duplication by ~40% through shared design system",
    ],
    techStack: ["React", "TypeScript", "MUI", "Styled Components", "Zustand", "React Context API"],
    featured: true,
  },
  {
    id: "ats",
    title: "ATS SmartApp — Traffic & Parking Management",
    company: "QBurst Technologist",
    period: "2021 – 2022",
    problem:
      "A traffic and parking device management platform suffered from slow performance under high data loads and a tightly-coupled codebase that made new feature delivery slow.",
    solution:
      "Developed backend APIs with Node.js/Express while maintaining clean, modular React components on the frontend. Optimised and scaled application modules, and worked closely with QA to systematically eliminate software defects.",
    impact: [
      "Reduced page load times through targeted module optimization",
      "Improved defect detection rate by tightening QA collaboration loops",
      "Enabled full-stack ownership between React + Node.js layers",
    ],
    techStack: ["React", "Node.js", "Express.js", "TypeORM", "PostgreSQL", "REST APIs"],
    featured: true,
  },
  {
    id: "healthcare",
    title: "Healthcare Information System",
    company: "Kameda Infologies",
    period: "2019 – 2021",
    problem:
      "A large healthcare platform needed rich media capabilities — video recording for clinical sessions — and a smoother Angular upgrade path to reduce technical debt.",
    solution:
      "Integrated video recording via HTML5 and Video.js for clinical and admin workflows. Built reusable Angular components, services, pipes, and directives. Implemented real-time communication with SignalR and led the Angular 6 → Angular 8 migration.",
    impact: [
      "Successfully migrated a production Angular 6 app to Angular 8 with zero downtime",
      "Enabled real-time clinical workflows via SignalR async communication",
      "Video recording features adopted across 4+ clinical modules",
    ],
    techStack: ["Angular 8", "TypeScript", "HTML5", "Video.js", "SignalR", "RxJS"],
    featured: true,
  },
  {
    id: "spurt",
    title: "Spurt Commerce — Multi-Platform E-Commerce",
    company: "Piccosoft Software Labs",
    period: "2018 – 2019",
    problem:
      "A multi-vendor e-commerce application needed to work seamlessly across platforms, handle complex state at scale, and support offline-first capabilities for low-connectivity users.",
    solution:
      "Built the application using Angular + NgRx for predictable, scalable state management. Implemented Progressive Web App (PWA) features and Service Workers for offline-first experiences. Automated PDF generation (order invoices, reports) using pdfMake.",
    impact: [
      "PWA implementation improved mobile engagement for low-connectivity users",
      "Automated PDF generation saved ~5 engineering hours/week",
      "NgRx architecture made state predictable across 20+ complex workflows",
    ],
    techStack: ["Angular", "NgRx", "TypeScript", "PWA", "Service Workers", "pdfMake"],
    featured: false,
  },
  {
    id: "balanced-breath",
    title: "Balanced Breath — Role-Based Learning Platform",
    company: "Piccosoft Software Labs",
    period: "2018 – 2019",
    problem:
      "A wellness learning platform needed clean role management for students and teachers, with secure auth and high code quality enforced at scale.",
    solution:
      "Developed role-based access management using Angular with RxJS operators for async data flows. Implemented HTTP Interceptors for authentication and enforced linting standards to maintain code quality.",
    impact: [
      "Zero production auth-related bugs post-launch",
      "Linting standards improved team-wide code consistency",
      "RxJS-based async patterns reduced component complexity significantly",
    ],
    techStack: ["Angular", "RxJS", "TypeScript", "HTTP Interceptors"],
    featured: false,
  },
];

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    company: "QBurst Technologist",
    role: "Lead Engineer",
    period: "Feb 2021 – Present",
    location: "India",
    highlights: [
      "Led multiple frontend teams across 3 major product initiatives (Armada, IAMS, ATS)",
      "Drove frontend architecture decisions — component systems, state management patterns, API integration strategies",
      "Mentored engineers through structured code reviews and collaborative R&D sessions",
      "Consistently optimised application performance and translated Figma designs to pixel-perfect UIs",
    ],
  },
  {
    company: "Kameda Infologies",
    role: "Software Engineer",
    period: "Dec 2019 – Jan 2021",
    location: "India",
    highlights: [
      "Integrated rich media (video recording) into healthcare workflows using HTML5 and Video.js",
      "Built scalable Angular components — services, pipes, directives — following defined architecture",
      "Led Angular 6 → Angular 8 migration for a production healthcare system",
      "Implemented real-time data sync with SignalR for clinical sections",
    ],
  },
  {
    company: "Piccosoft Software Labs",
    role: "Software Engineer",
    period: "Feb 2018 – Nov 2019",
    location: "India",
    highlights: [
      "Developed a multi-platform e-commerce app (Spurt Commerce) using Angular + NgRx",
      "Implemented PWA features and Service Workers for offline-first capabilities",
      "Built role-based access control for a wellness platform using RxJS and interceptors",
      "Automated document generation, saving significant engineering time weekly",
    ],
  },
];

export const achievements = [
  {
    metric: "8+",
    label: "Years of Experience",
    description: "Building production-grade web applications across industries",
    icon: "calendar",
  },
  {
    metric: "3+",
    label: "Teams Led",
    description: "Managed and mentored cross-functional frontend engineering teams",
    icon: "users",
  },
  {
    metric: "60%",
    label: "Context-Switching Reduced",
    description: "By consolidating multi-tool workflows into a unified console",
    icon: "zap",
  },
  {
    metric: "40%",
    label: "Component Duplication Cut",
    description: "Through shared design system implementation in IAMS project",
    icon: "layers",
  },
  {
    metric: "0",
    label: "Auth Bugs Post-Launch",
    description: "Clean interceptor-based auth implementation in production",
    icon: "shield",
  },
  {
    metric: "5+",
    label: "Engineers Mentored",
    description: "Task delegation, code reviews, and technical growth guidance",
    icon: "award",
  },
];

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  description: string;
  icon: string; // lucide icon key
  credentialUrl?: string;
}

export const certifications: Certification[] = [
  {
    title: "GitHub Copilot Certification",
    issuer: "GitHub",
    year: "2026",
    description:
      "Certified in AI-assisted development workflows using GitHub Copilot — covering code completion, chat, and productivity patterns for professional engineers.",
    icon: "bot",
    credentialUrl: "https://learn.microsoft.com/api/credentials/share/en-gb/AkishaMaryJM-0134/8B672A6738342C41?sharingId=1214D543A889B753",
  },
];
