import type { Project, BlogPost, SocialLink } from "@/types"

export const personalInfo = {
  name: "Dzaky Aptanta",
  role: "Fullstack Developer",
  headline: "I build web apps that solve real problems",
  bio: "Fullstack developer with experience building modern web applications. Passionate about clean architecture, performant UIs, and great user experiences.",
  email: "dzaky@example.com",
  location: "Indonesia",
  avatar: "/profile.jpeg",
  resumeUrl: "/resume.pdf",
}

export const projects: Project[] = [
  {
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    description:
      "A full-featured e-commerce platform with real-time inventory management, payment integration, and admin dashboard.",
    tags: ["Next.js", "TypeScript", "Prisma", "Stripe"],
    image: "/projects/ecommerce.svg",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/dzakyaptanta",
    featured: true,
  },
  {
    slug: "task-management",
    title: "Task Management App",
    description:
      "Collaborative task management tool with real-time updates, drag-and-drop kanban board, and team analytics.",
    tags: ["React", "Node.js", "Socket.io", "PostgreSQL"],
    image: "/projects/taskapp.svg",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/dzakyaptanta",
    featured: true,
  },
  {
    slug: "ai-chat-assistant",
    title: "AI Chat Assistant",
    description:
      "Intelligent chatbot powered by LLM with context-aware responses, document Q&A, and multi-language support.",
    tags: ["Python", "FastAPI", "LangChain", "React"],
    image: "/projects/ai-chat.svg",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/dzakyaptanta",
    featured: true,
  },
  {
    slug: "fitness-tracker",
    title: "Fitness Tracker",
    description:
      "Mobile-first fitness tracking app with workout plans, progress charts, and social features.",
    tags: ["Flutter", "Firebase", "Dart"],
    image: "/projects/fitness.svg",
    liveUrl: "https://example.com",
    featured: false,
  },
]

export const blogPosts: BlogPost[] = [
  {
    slug: "building-scalable-apis",
    title: "Building Scalable APIs with Clean Architecture",
    excerpt:
      "Learn how to structure your backend services for maintainability and performance at scale.",
    date: "2026-06-15",
    tags: ["Backend", "Architecture", "Node.js"],
    readingTime: "8 min read",
  },
  {
    slug: "react-server-components",
    title: "React Server Components: A Practical Guide",
    excerpt:
      "Understanding RSC patterns and when to use server vs client components in Next.js.",
    date: "2026-05-20",
    tags: ["React", "Next.js", "Frontend"],
    readingTime: "12 min read",
  },
  {
    slug: "css-animation-tips",
    title: "10 CSS Animation Tips for Better UX",
    excerpt:
      "Subtle animations that make your interfaces feel polished and professional.",
    date: "2026-04-10",
    tags: ["CSS", "Animation", "UX"],
    readingTime: "6 min read",
  },
]

export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/dzakyaptanta", icon: "github" },
  { name: "LinkedIn", url: "https://linkedin.com/in/dzakyaptanta", icon: "linkedin" },
  { name: "Twitter", url: "https://twitter.com/dzakyaptanta", icon: "twitter" },
  { name: "Email", url: "mailto:dzaky@example.com", icon: "email" },
]

export const skills = [
  { name: "Next.js", level: 90 },
  { name: "React", level: 85 },
  { name: "TypeScript", level: 80 },
  { name: "Node.js", level: 78 },
  { name: "Python", level: 75 },
  { name: "PostgreSQL", level: 70 },
  { name: "Docker", level: 65 },
  { name: "GraphQL", level: 60 },
]
