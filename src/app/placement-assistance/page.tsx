import type { Metadata } from 'next'
import Link from 'next/link'
import { Briefcase, CheckCircle, ArrowRight, Star, Users, TrendingUp, FileText, MessageSquare, Building2 } from 'lucide-react'
import LeadForm from '@/components/ui/LeadForm'
import FAQSection from '@/components/ui/FAQSection'

export const metadata: Metadata = {
  title: 'Placement Assistance | IT Job Support in Pune | SkillNest Tech Solutions',
  description: 'SkillNest Tech Solutions provides comprehensive placement assistance — resume building, mock interviews, aptitude training and referrals to 100+ hiring partners across Pune and India.',
}

const placementSteps = [
  { icon: FileText, title: 'Resume & LinkedIn Optimisation', desc: 'Our placement team reviews and rewrites your resume to highlight the right skills, projects and keywords that get you shortlisted.' },
  { icon: MessageSquare, title: 'Mock Interview Preparation', desc: 'Practice technical and HR interviews with our trainers using real questions from top IT companies. Get detailed feedback after each session.' },
  { icon: TrendingUp, title: 'Aptitude & Soft Skills Training', desc: 'Quantitative aptitude, logical reasoning, communication skills and group discussion preparation — covering everything that IT recruitment rounds test.' },
  { icon: Building2, title: 'Referrals to Hiring Partners', desc: 'We have 100+ active hiring partners across Pune, Bengaluru, Hyderabad and remote roles. Your profile is shared directly with relevant recruiters.' },
  { icon: Users, title: 'Alumni Network & Referrals', desc: 'Our 1000+ alumni community actively refers fellow SkillNest graduates for open positions within their organisations.' },
  { icon: Briefcase, title: 'Job Portal & Application Support', desc: 'Guidance on using Naukri, LinkedIn and company portals effectively — how to apply, follow up, and track your applications.' },
]

const hiringDomains = ['Product Companies', 'IT Services Firms', 'Startups', 'MNCs', 'Consulting Firms', 'BFSI Sector', 'E-Commerce', 'Healthcare IT']

const testimonials = [
  { name: 'Rahul Sharma', role: 'DevOps Engineer — Infosys', text: 'The mock interviews at SkillNest were tougher than the real ones. By the time I sat for actual interviews, I felt completely prepared. Got placed within 6 weeks of completing the course.' },
  { name: 'Priya Patil', role: 'Data Analyst — TCS', text: 'My resume was a mess before the placement team worked on it. They restructured everything, added the right keywords, and I started getting callbacks almost immediately.' },
  { name: 'Amit Kulkarni', role: 'Full Stack Developer — Startup', text: 'I had no connections in the IT industry. Through SkillNest\'s network I got referred directly to the hiring manager — skipping the initial screening rounds completely.' },
]

const faqs = [
  { q: 'Is placement guaranteed?', a: 'We provide strong, structured placement support and have an excellent track record. While we cannot guarantee a job offer (no institute genuinely can), we commit to supporting you with everything in our power until you are placed.' },
  { q: 'How many companies do you have tie-ups with?', a: 'We have 100+ active hiring partners across Pune, Bengaluru, Hyderabad and remote roles — ranging from product startups to large IT services companies and MNCs.' },
  { q: 'How long does placement support last after the course?', a: 'We provide placement support for up to 6 months after course completion. Our team stays with you until you are successfully placed.' },
  { q: 'Do you help with off-campus placements too?', a: 'Yes. Most of our placements are through direct company connections and alumni referrals — we actively help you access opportunities beyond public job portals.' },
]

export default function PlacementAssistancePage() {
  return (
    <>
      <section className="relative pt-28 pb-16 bg-hero-gradient grid-bg overflow-hidden">
        <div className="glow-dot w-[400px] h-[400px] bg-brand-600/12 top-0 right-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start relative">
          <div>
            <div className="section-label mb-4">Placement Assistance</div>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-4 leading-tight">
              We Don&apos;t Just Train You — <span className="gradient-text">We Get You Hired</span>
            </h1>
            <p className="text-slate-400 text-base leading-relaxed mb-6">
              Our dedicated placement team works with every student from resume building through to offer letter — with mock interviews, hiring partner referrals, and ongoing support for up to 6 months post-completion.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[['100+', 'Hiring Partners'], ['95%', 'Placement Rate'], ['500+', 'Students Placed'], ['6 Months', 'Post-Course Support']].map(([v, l]) => (
                <div key={l} className="glass-card p-4 text-center">
                  <div className="font-display font-extrabold text-2xl text-white mb-1">{v}</div>
                  <div className="text-xs text-slate-500">{l}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-3 flex-wrap">
              <Link href="/contact" className="btn-primary py-3 px-6">Get Placement Support <ArrowRight size={16} /></Link>
              <a href="tel:+917058540625" className="btn-outline py-3 px-6">📞 +91 70585 40625</a>
            </div>
          </div>
          <div><LeadForm title="Start Your Job Journey" subtitle="Talk to our placement team — we'll map out your path to your first IT job." /></div>
        </div>
      </section>

      {/* Placement Process */}
      <section className="py-20 bg-section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label">Our Process</div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              Complete <span className="gradient-text">Placement Support</span> — End to End
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {placementSteps.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card glass-card-hover p-6">
                <div className="w-11 h-11 rounded-xl bg-brand-600/12 border border-brand-600/18 flex items-center justify-center text-brand-400 mb-4">
                  <Icon size={22} />
                </div>
                <h3 className="font-display font-bold text-white text-base mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Domains */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="section-label mb-4">Hiring Sectors</div>
          <h2 className="font-display font-bold text-2xl text-white mb-8">Industries Our Students Get Hired In</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {hiringDomains.map(d => (
              <span key={d} className="bg-white/5 border border-white/8 text-slate-300 text-sm font-medium px-5 py-2.5 rounded-full">{d}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label">Success Stories</div>
            <h2 className="font-display font-bold text-3xl text-white mb-4">What Our <span className="gradient-text">Placed Students Say</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.name} className="glass-card p-6 flex flex-col">
                <div className="flex gap-0.5 mb-4">{Array.from({length:5}).map((_,i) => <Star key={i} size={13} fill="currentColor" className="text-amber-400" />)}</div>
                <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-600 to-accent-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">{t.name.charAt(0)}</div>
                  <div>
                    <div className="font-semibold text-white text-sm">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-3xl text-white">Placement <span className="gradient-text">FAQs</span></h2>
          </div>
          <FAQSection items={faqs} />
        </div>
      </section>
    </>
  )
}
