import type { Metadata } from 'next'
import Link from 'next/link'
import { Compass, ArrowRight, CheckCircle, Users, Target, Star } from 'lucide-react'
import LeadForm from '@/components/ui/LeadForm'
import FAQSection from '@/components/ui/FAQSection'

export const metadata: Metadata = {
  title: 'Career Guidance in Pune | IT Career Counselling | SkillNest Tech Solutions',
  description: 'Free career guidance for freshers, students and working professionals in Pune. Get expert IT career counselling to choose the right course — DevOps, Data Science, Full Stack or Cloud.',
}

const paths = [
  { title: 'DevOps Engineering', match: 'You enjoy understanding how systems and infrastructure work, love automating tasks, and are curious about cloud and deployment pipelines.', course: 'DevOps Program', href: '/courses/devops', salary: '₹5–18 LPA', demand: '⭐ Very High' },
  { title: 'Data Analytics', match: 'You enjoy working with numbers, spotting patterns in data, and communicating insights clearly to business stakeholders using dashboards and reports.', course: 'Data Analytics Program', href: '/courses/data-analytics', salary: '₹4–12 LPA', demand: '⭐ High' },
  { title: 'Data Science & ML', match: 'You enjoy mathematics, building predictive models, and working at the intersection of statistics and programming to solve complex business problems.', course: 'Data Science Program', href: '/courses/data-science', salary: '₹6–20 LPA', demand: '⭐ Very High' },
  { title: 'Full Stack Development', match: 'You love building things people can see and use — designing web interfaces, writing backend logic, and shipping complete applications.', course: 'Full Stack Development', href: '/courses/full-stack', salary: '₹4–15 LPA', demand: '⭐ High' },
  { title: 'Cloud Computing', match: 'You are interested in cloud infrastructure, enjoy understanding how large-scale systems are built and managed, and want to work with AWS, Azure or GCP.', course: 'Cloud Computing Program', href: '/courses/cloud-computing', salary: '₹5–18 LPA', demand: '⭐ Very High' },
]

const steps = [
  { step: '01', title: 'Book a Free Session', desc: 'Fill in the form below or call us. Our counsellors will schedule a free 30-minute career counselling call with you.' },
  { step: '02', title: 'Background Assessment', desc: 'We discuss your educational background, work experience, interests and career goals to understand where you currently stand.' },
  { step: '03', title: 'Personalised Roadmap', desc: 'Based on your profile, we recommend the right course, batch timing, and a realistic career roadmap with expected timelines and salary ranges.' },
  { step: '04', title: 'Enrol & Start Learning', desc: 'Once you are comfortable, we help you enrol in the most suitable batch — and support you all the way through to placement.' },
]

const faqs = [
  { q: 'Is the career counselling session free?', a: 'Yes — completely free and with no obligation to enrol. We want you to make an informed decision.' },
  { q: 'Who is this career guidance for?', a: 'Freshers, college students, working professionals looking to switch careers, and IT professionals wanting to upskill — anyone at any stage of their career journey.' },
  { q: 'How long is a counselling session?', a: 'Typically 30–45 minutes, conducted over a call or in person at our Karve Nagar office in Pune.' },
  { q: 'Can I switch fields — say from non-IT to IT?', a: 'Absolutely. Many of our most successful students come from non-IT backgrounds. Our counsellors will assess your transferable skills and map the most practical path into tech.' },
]

export default function CareerGuidancePage() {
  return (
    <>
      <section className="relative pt-28 pb-16 bg-hero-gradient grid-bg overflow-hidden">
        <div className="glow-dot w-[400px] h-[400px] bg-brand-600/12 top-0 right-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start relative">
          <div>
            <div className="section-label mb-4">Career Guidance</div>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-4 leading-tight">
              Free IT Career <span className="gradient-text">Counselling in Pune</span>
            </h1>
            <p className="text-slate-400 text-base leading-relaxed mb-6">
              Not sure which IT course is right for you? Our expert counsellors will assess your background, interests and goals and give you a clear, honest recommendation — completely free and with no pressure to enrol.
            </p>
            <div className="space-y-3 mb-8">
              {['Free 30-minute counselling call', 'Personalised course recommendation', 'Realistic salary & career roadmap', 'Batch timing advice to fit your schedule', 'Support for freshers, students & professionals', 'In-person or online sessions available'].map(t => (
                <span key={t} className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircle size={14} className="text-green-400 flex-shrink-0" />{t}
                </span>
              ))}
            </div>
            <div className="flex gap-3 flex-wrap">
              <a href="#book" className="btn-primary py-3 px-6">Book Free Session <ArrowRight size={16} /></a>
              <a href="tel:+917058540625" className="btn-outline py-3 px-6">📞 +91 70585 40625</a>
            </div>
          </div>
          <div id="book"><LeadForm title="Book Free Career Counselling" subtitle="We'll call you back within 24 hours — no pressure, just honest advice." /></div>
        </div>
      </section>

      {/* Career Paths */}
      <section className="py-20 bg-section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label">Career Paths</div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              Which IT Career Is <span className="gradient-text">Right for You?</span>
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">Use this as a starting point — our counsellors will help you choose with full context of your background.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paths.map(p => (
              <div key={p.title} className="glass-card glass-card-hover p-6 flex flex-col">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-brand-600/12 border border-brand-600/18 flex items-center justify-center text-brand-400">
                    <Compass size={18} />
                  </div>
                  <h3 className="font-display font-bold text-white text-base">{p.title}</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{p.match}</p>
                <div className="flex justify-between text-xs text-slate-500 mb-4 pt-3 border-t border-white/5">
                  <span>💰 {p.salary}</span>
                  <span>Demand: {p.demand}</span>
                </div>
                <Link href={p.href} className="btn-primary text-sm py-2.5 justify-center">
                  Explore {p.course} <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label">How It Works</div>
            <h2 className="font-display font-bold text-3xl text-white mb-4">Your <span className="gradient-text">Career Guidance Journey</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(s => (
              <div key={s.step} className="glass-card p-6 text-center">
                <div className="font-display font-extrabold text-4xl text-brand-600/30 mb-3">{s.step}</div>
                <h3 className="font-display font-bold text-white text-base mb-2">{s.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-section-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-3xl text-white">Career Guidance <span className="gradient-text">FAQs</span></h2>
          </div>
          <FAQSection items={faqs} />
        </div>
      </section>
    </>
  )
}
