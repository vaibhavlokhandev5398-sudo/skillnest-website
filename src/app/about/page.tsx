import type { Metadata } from 'next'
import Link from 'next/link'
import { Target, Eye, Heart, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us | SkillNest Tech Solutions — IT Training Institute Pune',
  description: 'Learn about SkillNest Tech Solutions — our mission, values, and commitment to delivering job-oriented IT training in Pune with real projects and placement support.',
}

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-28 pb-16 bg-hero-gradient grid-bg overflow-hidden">
        <div className="glow-dot w-[400px] h-[400px] bg-brand-600/12 top-0 right-0" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="section-label mb-4">About Us</div>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-5">
            Transforming Careers Through <span className="gradient-text">Practical IT Training</span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto">
            SkillNest Tech Solutions is a Pune-based IT training institute focused on practical, job-oriented education — bridging the gap between academic knowledge and what the industry actually needs.
          </p>
        </div>
      </section>

      <section className="py-20 bg-section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              { icon: Target, title: 'Our Mission', text: 'To provide affordable, high-quality, industry-focused IT training that gives every learner — fresher, career switcher, or working professional — the practical skills and confidence to land and grow in their chosen tech role.' },
              { icon: Eye, title: 'Our Vision', text: "To be Pune's most trusted IT training partner — known not just for our curriculum, but for the career outcomes we deliver for every student who walks through our doors." },
              { icon: Heart, title: 'Our Values', text: 'Practical over theoretical. Outcome-focused. Honest about what it takes. Committed to every learner\'s success — not just during the course, but through their first job and beyond.' },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="glass-card p-7">
                <div className="w-12 h-12 rounded-xl bg-brand-600/12 border border-brand-600/18 flex items-center justify-center text-brand-400 mb-5">
                  <Icon size={24} />
                </div>
                <h2 className="font-display font-bold text-white text-xl mb-3">{title}</h2>
                <p className="text-slate-400 text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <div className="glass-card p-8 md:p-12 mb-12">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="section-label mb-4">Our Story</div>
                <h2 className="font-display font-bold text-3xl text-white mb-5">Built by IT Professionals, for Aspiring IT Professionals</h2>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">SkillNest Tech Solutions was founded by a team of industry practitioners who noticed a growing gap: students and professionals completing formal degrees or online courses but still struggling to get hired, because they lacked hands-on experience with the tools companies actually use.</p>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">We set out to fix that — building curriculum around what Pune&apos;s IT employers are actively hiring for, with live training, real projects, and a genuine commitment to placement outcomes.</p>
                <p className="text-slate-400 text-sm leading-relaxed">Today we offer five job-oriented programs — DevOps, Data Analytics, Data Science, Full Stack Development, and Cloud Computing — all delivered by working professionals who bring real industry context into every session.</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[['1000+', 'Students Trained'], ['100+', 'Hiring Partners'], ['95%', 'Satisfaction Rate'], ['50+', 'Real Projects']].map(([v, l]) => (
                  <div key={l} className="bg-white/3 border border-white/7 rounded-xl p-5 text-center">
                    <div className="font-display font-extrabold text-3xl text-white mb-1">{v}</div>
                    <div className="text-xs text-slate-500">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center">
            <h2 className="font-display font-bold text-2xl text-white mb-3">Ready to Join Our Community?</h2>
            <p className="text-slate-400 mb-6 text-sm">Book a free demo class and see the SkillNest difference for yourself.</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/contact" className="btn-primary px-8">Book Free Demo <ArrowRight size={16} /></Link>
              <Link href="/courses" className="btn-outline px-8">Explore Courses</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
