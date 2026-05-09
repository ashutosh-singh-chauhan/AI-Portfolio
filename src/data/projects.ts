export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  tech: string[];
  github: string;
  demo: string;
  featured: boolean;
  size: "large" | "medium" | "small";
  gradient: string;
  accentColor: string;
  bgColor: string;
  year: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "AI Resume Scanner",
    description:
      "Intelligent resume parsing powered by OpenAI GPT-4 with smart job-matching and skill gap analysis at enterprise scale.",
    longDescription:
      "Built an AI-powered resume scanner at H&M that parses resumes using OpenAI GPT-4, extracts structured data, and matches candidates to job requirements. Features include skill gap analysis, ATS scoring, and bulk processing for enterprise hiring pipelines.",
    category: "AI SaaS",
    tech: ["OpenAI GPT-4", "Next.js 14", "TypeScript", "Chakra UI", "NestJS", "MongoDB"],
    github: "#",
    demo: "#",
    featured: true,
    size: "large",
    gradient: "from-cyan-500 via-blue-600 to-purple-700",
    accentColor: "#00f5ff",
    bgColor: "rgba(0, 245, 255, 0.05)",
    year: "2024",
  },
  {
    id: 2,
    title: "Cross-Brand Cloth Matcher",
    description:
      "Semantic clothing recommendation engine using Google Gemini Pro and MongoDB Atlas vector search for cross-brand fashion matching.",
    longDescription:
      "Developed a cloth recommendation system at H&M using Google Gemini Pro for image understanding and MongoDB Atlas vector search for semantic similarity. Enables cross-brand matching with RAG-powered style intelligence.",
    category: "AI Platform",
    tech: ["Google Gemini Pro", "MongoDB Atlas", "Vector Search", "RAG", "Next.js", "NestJS"],
    github: "#",
    demo: "#",
    featured: true,
    size: "medium",
    gradient: "from-purple-600 via-pink-600 to-rose-500",
    accentColor: "#a855f7",
    bgColor: "rgba(168, 85, 247, 0.05)",
    year: "2024",
  },
  {
    id: 3,
    title: "Geekster Platform",
    description:
      "Full ed-tech platform revamp with Next.js 13 driving 20% quarterly revenue growth and headless CMS integration.",
    longDescription:
      "Led the complete revamp of Geekster's marketing website using Next.js 13 App Router. Implemented Strapi headless CMS for blogs, automated cron jobs for test evaluation, and Firebase Firestore sync scripts that reduced server load by 10%.",
    category: "Ed-Tech SaaS",
    tech: ["Next.js 13", "Strapi CMS", "NestJS", "MongoDB", "AWS", "Firebase"],
    github: "#",
    demo: "#",
    featured: true,
    size: "medium",
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
    accentColor: "#10b981",
    bgColor: "rgba(16, 185, 129, 0.05)",
    year: "2023",
  },
  {
    id: 4,
    title: "EvergreenClub Social",
    description:
      "Real-time social platform with WebSocket chat, mentor marketplace, and infinite scroll feed for 10k+ active users.",
    longDescription:
      "Built core social platform features for EvergreenClub — post feeds, real-time notifications via Firebase FCM, mentor discovery with filters, and Socket.IO powered chat. React Query integration improved data fetching efficiency significantly.",
    category: "Social Platform",
    tech: ["React", "Next.js", "Socket.IO", "React Query", "Material UI", "Firebase"],
    github: "#",
    demo: "#",
    featured: false,
    size: "small",
    gradient: "from-orange-500 via-red-500 to-pink-600",
    accentColor: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.05)",
    year: "2022",
  },
  {
    id: 5,
    title: "COE Excellence Tool",
    description:
      "Enterprise Center of Excellence management tool built from scratch with NextJS-14, TypeScript and AI-assisted workflows.",
    longDescription:
      "Designed and developed a comprehensive COE (Center of Excellence) tool from zero to production at H&M. Features include project tracking, knowledge management, AI-assisted documentation, and team performance analytics.",
    category: "Enterprise SaaS",
    tech: ["Next.js 14", "TypeScript", "Chakra UI", "NestJS", "PostgreSQL"],
    github: "#",
    demo: "#",
    featured: false,
    size: "small",
    gradient: "from-blue-600 via-indigo-600 to-violet-700",
    accentColor: "#6366f1",
    bgColor: "rgba(99, 102, 241, 0.05)",
    year: "2024",
  },
  {
    id: 6,
    title: "IAS Certificate Generator",
    description:
      "Automated PDF certificate generation system for IAS aspirants with dynamic data injection and bulk export.",
    longDescription:
      "Built an automated certificate generation system at Edstem Technologies using PDFKit and Node.js. Features dynamic data injection, custom fonts, branded templates, and bulk generation with email delivery.",
    category: "Automation Tool",
    tech: ["Node.js", "PDFKit", "ExpressJS", "MongoDB", "ReactJS"],
    github: "#",
    demo: "#",
    featured: false,
    size: "small",
    gradient: "from-yellow-500 via-amber-500 to-orange-600",
    accentColor: "#f59e0b",
    bgColor: "rgba(245, 158, 11, 0.05)",
    year: "2021",
  },
];
