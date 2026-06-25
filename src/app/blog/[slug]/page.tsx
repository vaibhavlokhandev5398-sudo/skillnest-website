import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag } from 'lucide-react'
import { blogPosts, getBlogPost } from '@/lib/blogData'
import LeadForm from '@/components/ui/LeadForm'

export async function generateStaticParams() {
  return blogPosts.map(post => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<any> }): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}
  return {
    title: `${post.title} | SkillNest Blog`,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: { canonical: `https://skillnesttech.com/blog/${post.slug}` },
    openGraph: { type: 'article', title: post.title, description: post.metaDescription },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<any> }) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  const related = blogPosts.filter(p => p.slug !== post.slug).slice(0, 2)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.metaDescription,
            datePublished: post.date,
            author: { '@type': 'Organization', name: 'SkillNest Tech Solutions' },
            publisher: { '@type': 'Organization', name: 'SkillNest Tech Solutions', email: 'skillnestinfo98@gmail.com' },
            mainEntityOfPage: `https://skillnesttech.com/blog/${post.slug}`,
          }),
        }}
      />

      {/* Hero */}
      <section className="relative pt-28 pb-12 bg-hero-gradient grid-bg overflow-hidden">
        <div className="glow-dot w-[400px] h-[400px] bg-brand-600/12 top-0 left-1/4" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-brand-400 hover:text-brand-300 mb-6 transition-colors">
            <ArrowLeft size={14} />Back to Blog
          </Link>
          <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
            <span className="flex items-center gap-1.5 text-brand-400 font-semibold"><Tag size={11} />{post.category}</span>
            <span className="flex items-center gap-1.5"><Calendar size={11} />{post.date}</span>
            <span className="flex items-center gap-1.5"><Clock size={11} />{post.readTime}</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-4xl text-white leading-tight mb-4">{post.title}</h1>
          <p className="text-slate-400 text-base leading-relaxed">{post.excerpt}</p>
        </div>
      </section>

      {/* Article Body */}
      <section className="py-16 bg-section-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <article>
            {post.intro.map((p, i) => (
              <p key={i} className="text-slate-400 leading-relaxed mb-5 text-[15px]">{p}</p>
            ))}
            {post.sections.map((section, i) => (
              <div key={i} className="mb-8">
                <h2 className="font-display font-bold text-white text-xl md:text-2xl mb-3 mt-2">{section.heading}</h2>
                {section.body.map((p, j) => (
                  <p key={j} className="text-slate-400 leading-relaxed mb-4 text-[15px]">{p}</p>
                ))}
              </div>
            ))}
          </article>

          {/* Inline CTA */}
          <div className="glass-card p-6 mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-white text-lg mb-1">Ready to take the next step?</h3>
              <p className="text-slate-500 text-sm">Explore the {post.ctaCourse.name} at SkillNest Tech Solutions, Pune.</p>
            </div>
            <Link href={post.ctaCourse.href} className="btn-primary px-6 py-3 whitespace-nowrap">
              Learn More <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl text-white mb-8 text-center">Related <span className="gradient-text">Articles</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {related.map(rp => (
              <Link key={rp.slug} href={`/blog/${rp.slug}`} className="glass-card glass-card-hover p-6">
                <span className="text-xs text-brand-400 font-semibold">{rp.category}</span>
                <h3 className="font-display font-bold text-white text-base mt-2 mb-2 leading-snug">{rp.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{rp.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Form */}
      <section className="py-16 bg-section-gradient">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <LeadForm title="Book a Free Demo Class" subtitle="Get a counsellor call within 24 hours and start your journey." />
        </div>
      </section>
    </>
  )
}
