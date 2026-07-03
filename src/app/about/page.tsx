import Image from "next/image"
import { SectionHeading } from "@/components/SectionHeading"
import { ScrollReveal } from "@/components/ScrollReveal"
import { personalInfo, skills } from "@/lib/data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about my background, skills, and experience.",
}

export default function AboutPage() {
  return (
    <div className="px-6 pt-32 pb-24">
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <SectionHeading title="About Me" subtitle="Get to know me better" />
        </ScrollReveal>

        <div className="grid gap-16 lg:grid-cols-5">
          <ScrollReveal delay={0.1} className="lg:col-span-3">
            <div className="space-y-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              <p className="text-base">
                Hey there! I&apos;m <strong className="text-zinc-900 dark:text-zinc-50">{personalInfo.name}</strong>, a fullstack developer
                based in <strong className="text-zinc-900 dark:text-zinc-50">{personalInfo.location}</strong>.
              </p>
              <p>{personalInfo.bio}</p>
              <p>
                My journey in tech started with curiosity about how websites work,
                which led me to learn HTML and CSS. From there, I dove into JavaScript
                and never looked back. Today, I work with modern frameworks and tools
                to build products that make a difference.
              </p>
              <p>
                I believe in writing clean, maintainable code and creating experiences
                that users love. Every project is an opportunity to learn something new
                and push the boundaries of what&apos;s possible.
              </p>
              <p>
                When I&apos;m not coding, you&apos;ll find me contributing to open-source
                projects, writing technical articles, or exploring the latest in web
                technologies. I also enjoy hiking, photography, and a good cup of
                coffee.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="lg:col-span-2">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-6 flex items-center gap-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-zinc-200 dark:border-zinc-800">
                  <Image
                    src={personalInfo.avatar}
                    alt={personalInfo.name}
                    fill
                    className="object-cover object-top"
                    sizes="64px"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
                    {personalInfo.name}
                  </h3>
                  <p className="text-sm text-zinc-500">{personalInfo.role}</p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-zinc-500">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-zinc-400">
                    <path fillRule="evenodd" d="m9.69 18.933.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 0 0 .281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 1 0 3 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 0 0 2.273 1.765 11.842 11.842 0 0 0 .976.544l.062.029.018.008.006.003ZM10 11.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" clipRule="evenodd" />
                  </svg>
                  <span>{personalInfo.location}</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-500">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-zinc-400">
                    <path d="M3 4a2 2 0 0 0-2 2v1.161l8.441 4.221a1.25 1.25 0 0 0 1.118 0L19 7.162V6a2 2 0 0 0-2-2H3Z" />
                    <path d="m19 8.839-7.77 3.885a2.75 2.75 0 0 1-2.46 0L1 8.839V14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.839Z" />
                  </svg>
                  <span>{personalInfo.email}</span>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={personalInfo.resumeUrl}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 px-4 text-sm font-medium text-zinc-700 transition-all hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                    <path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.614L6.295 8.235a.75.75 0 1 0-1.09 1.03l4.25 4.5a.75.75 0 0 0 1.09 0l4.25-4.5a.75.75 0 0 0-1.09-1.03l-2.955 3.129V2.75Z" />
                    <path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" />
                  </svg>
                  Download Resume
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.3}>
          <div className="mt-20">
            <h3 className="mb-8 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Skills &amp; Technologies
            </h3>
            <div className="grid gap-6 sm:grid-cols-2">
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
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}
