import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import { blogPosts } from "@/lib/data"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) return {}

  return {
    title: post.title,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) notFound()

  return (
    <div className="px-6 pt-32 pb-24">
      <article className="mx-auto max-w-3xl">
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
            <path fillRule="evenodd" d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z" clipRule="evenodd" />
          </svg>
          Back to blog
        </Link>

        <div className="mb-6 flex items-center gap-3 text-sm text-zinc-400">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </time>
          <span>·</span>
          <span>{post.readingTime}</span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
          {post.title}
        </h1>

        <p className="mt-4 text-lg leading-relaxed text-zinc-500 dark:text-zinc-400">
          {post.excerpt}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-12 border-t border-zinc-200 pt-8 dark:border-zinc-800">
          <div className="prose prose-zinc mx-auto max-w-none dark:prose-invert prose-headings:font-bold prose-a:text-indigo-500">
            <p>
              This is where the full blog post content would go. You can use MDX or
              write HTML/JSX directly. For a production blog, consider using
              <code>next-mdx-remote</code> or <code>contentlayer</code> to render
              Markdown files from a <code>content/</code> directory.
            </p>
            <h2>Getting Started</h2>
            <p>
              Here&apos;s a sample section to demonstrate the typography and layout
              of a blog post page. The styling uses Tailwind Typography (prose) for
              beautiful default formatting.
            </p>
            <h3>Code Example</h3>
            <pre><code>{`function greet(name: string) {\n  return \`Hello, \${name}!\`;\n}\n\nconsole.log(greet("World"));`}</code></pre>
            <h2>Key Takeaways</h2>
            <ul>
              <li>Clean typography with proper hierarchy</li>
              <li>Reading progress indicator</li>
              <li>Responsive and accessible</li>
              <li>Dark mode support</li>
            </ul>
          </div>
        </div>
      </article>
    </div>
  )
}
