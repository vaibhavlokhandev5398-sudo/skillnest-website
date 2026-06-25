import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Calendar, Clock, Tag } from 'lucide-react'
import { blogPosts } from '@/lib/blogData'

export const metadata: Metadata = {
  title: 'Blog | IT Career Tips, DevOps, Data Science & Full Stack Insights',
  description: 'Career guides, course comparisons and industry insights on DevOps, Data Analytics, Data Science, Full Stack Development and Cloud Computing from SkillNest Tech Solutions, Pune.',
  alternates: { canonical: 'https://skillnesttech.com/blog' },
}

export default function BlogPage() {
  return (
    <>
      <section className="relative pt-28 pb-16 bg-hero-gradient grid-bg overflow-hidden">
        <div className="glow-dot w-[400px] h-[400px] bg-brand-600/12 top-0 right-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="section-label mb-4">SkillNest Blog</div>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-4">
            Career Guides &amp; <span className="gradient-text">Industry Insights</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Practical articles on DevOps, Data Analytics, Data Science, Full Stack Development and Cloud Computing — written for freshers, students and professionals building a tech career in Pune.
          </p>
        </div>
      </section>

      <section className="py-20 bg-section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map(post => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="glass-card glass-card-hover p-6 flex flex-col">
                <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                  <span className="flex items-center gap-1.5 text-brand-400 font-semibold"><Tag size={11} />{post.category}</span>
                  <span className="flex items-center gap-1.5"><Calendar size={11} />{post.date}</span>
                </div>
                <h2 className="font-display font-bold text-white text-base leading-snug mb-3 flex-1">{post.title}</h2>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">{post.excerpt}</p>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="flex items-center gap-1.5 text-xs text-slate-500"><Clock size={11} />{post.readTime}</span>
                  <span className="flex items-center gap-1.5 text-brand-400 text-sm font-semibold">Read More <ArrowRight size={13} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h2 className="font-display font-bold text-2xl text-white mb-4">Want Personalised Career Advice?</h2>
          <p className="text-slate-500 mb-6 text-sm">Talk to our counsellors about which course fits your background and goals — completely free.</p>
          <Link href="/career-guidance" className="btn-primary px-8">Get Career Guidance <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  )
}
