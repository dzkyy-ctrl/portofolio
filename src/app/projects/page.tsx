import { SectionHeading } from "@/components/SectionHeading"
import { ProjectCard } from "@/components/ProjectCard"
import { ScrollReveal } from "@/components/ScrollReveal"
import { projects } from "@/lib/data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore my portfolio of web development projects.",
}

export default function ProjectsPage() {
  return (
    <div className="px-6 pt-32 pb-24">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <SectionHeading
            title="Projects"
            subtitle="A collection of things I've built"
          />
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
