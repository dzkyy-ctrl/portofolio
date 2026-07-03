import { Hero } from "@/components/Hero"
import { SectionHeading } from "@/components/SectionHeading"
import { ProjectCard } from "@/components/ProjectCard"
import { ScrollReveal } from "@/components/ScrollReveal"
import { projects, personalInfo, skills } from "@/lib/data"
import Link from "next/link"

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured)

  return (
    <>
      <Hero />

      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <SectionHeading
              title="Featured Projects"
              subtitle="Some things I've built recently"
            />
          </ScrollReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>

          <ScrollReveal delay={0.2}>
            <div className="mt-10 text-center">
              <Link
                href="/projects"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-zinc-200 px-6 text-sm font-medium text-zinc-700 transition-all hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                View All Projects
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                  <path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" />
                </svg>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="border-t border-zinc-200 px-6 py-24 dark:border-zinc-800">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <SectionHeading
              title="About Me"
              subtitle="A quick overview of who I am"
            />
          </ScrollReveal>

          <div className="grid gap-12 lg:grid-cols-2">
            <ScrollReveal delay={0.1}>
              <div className="space-y-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                <p>{personalInfo.bio}</p>
                <p>
                  I specialize in building full-stack web applications with modern
                  technologies. From crafting pixel-perfect UIs to designing scalable
                  backend architectures, I enjoy every aspect of the development
                  process.
                </p>
                <p>
                  When I&apos;m not coding, you&apos;ll find me exploring new tech,
                  writing technical blog posts, or contributing to open-source
                  projects.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="space-y-4">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="font-medium text-zinc-700 dark:text-zinc-300">
                        {skill.name}
                      </span>
                      <span className="text-zinc-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-700"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <SectionHeading
              title="Latest Blog Posts"
              subtitle="Thoughts on development, design, and more"
            />
          </ScrollReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((_, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <Link href="/blog" className="group block">
                  <article className="rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700">
                    <div className="mb-3 flex items-center gap-2 text-xs text-zinc-400">
                      <span>May 20, 2026</span>
                      <span>·</span>
                      <span>8 min read</span>
                    </div>
                    <h3 className="font-semibold text-zinc-900 transition-colors group-hover:text-indigo-500 dark:text-zinc-50">
                      Building Scalable APIs with Clean Architecture
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-zinc-500 dark:text-zinc-400">
                      Learn how to structure your backend services for maintainability and performance at scale.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-md bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                        Backend
                      </span>
                      <span className="rounded-md bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                        Node.js
                      </span>
                    </div>
                  </article>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
