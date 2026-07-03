export interface Project {
  slug: string
  title: string
  description: string
  tags: string[]
  image: string
  liveUrl?: string
  githubUrl?: string
  featured: boolean
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  tags: string[]
  readingTime: string
}

export interface SocialLink {
  name: string
  url: string
  icon: string
}
