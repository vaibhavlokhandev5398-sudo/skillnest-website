import type { Metadata } from 'next'
import Link from 'next/link'
import { Clock, Users, Star, CheckCircle, ArrowRight, Play } from 'lucide-react'
import LeadForm from '@/components/ui/LeadForm'
import FAQSection from '@/components/ui/FAQSection'

export const metadata: Metadata = {
  title: 'Full Stack Development Course in Pune | React & Node.js Training | SkillNest',
  description: 'Join the best Full Stack Developer Training in Pune. Learn HTML, CSS, JavaScript, React, Node.js, MongoDB and REST APIs with real projects at SkillNest Tech Solutions.',
  keywords: ['Full Stack Development Course in Pune', 'Full Stack Developer Training Pune', 'React Node.js Training Pune'],
}

const curriculum = [
  { module: 'Module 1', title: 'HTML, CSS & Responsive Design', topics: ['Semantic HTML5', 'CSS3 & Flexbox/Grid', 'Responsive web design', 'CSS animations', 'Bootstrap basics'], duration: '1.5 weeks' },
  { module: 'Module 2', title: 'JavaScript & ES6+', topics: ['JS fundamentals', 'DOM manipulation', 'ES6 features', 'Async/await & Promises', 'Fetch API & JSON'], duration: '2 weeks' },
  { module: 'Module 3', title: 'React', topics: ['Components & JSX', 'useState & useEffect', 'Props & state management', 'React Router', 'Redux basics'], duration: '3 weeks' },
  { module: 'Module 4', title: 'Node.js & Express', topics: ['Node.js fundamentals', 'Express.js routing', 'Middleware', 'REST API development', 'Authentication & JWT'], duration: '2.5 weeks' },
  { module: 'Module 5', title: 'MongoDB & Database', topics: ['MongoDB fundamentals', 'Mongoose ORM', 'CRUD operations', 'Schema design', 'Aggregation pipeline'], duration: '1.5 weeks' },
  { module: 'Module 6', title: 'Full Stack Projects & Deployment', topics: ['Full stack app architecture', 'Git workflows', 'Deployment on Vercel/Render', 'Environment variables', 'Portfolio project'], duration: '3.5 weeks' },
]

const faqs = [
  { q: 'Will I learn both front-end and back-end?', a: 'Yes — the program covers the complete stack: HTML/CSS/JS/React on the front end, and Node.js/Express/MongoDB on the back end, plus deployment.' },
  { q: 'What is the average salary for a Full Stack Developer in Pune?', a: 'Entry-level Full Stack roles in Pune start at ₹4–6 LPA. Experienced Full Stack developers earn ₹8–15 LPA.' },
  { q: 'Do I need prior coding experience?', a: 'No. We start from HTML fundamentals and build up progressively. Curiosity and commitment are all you need to begin.' },
]

export default function FullStackPage() {
  return (
    <>
      <section className="relative pt-28 pb-16 bg-hero-gradient grid-bg overflow-hidden">
        <div className="glow-dot w-[500px] h-[500px] bg-brand-600/12 top-0 right-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start relative">
          <div>
            <div className="section-label mb-4">Full Stack Development</div>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-4 leading-tight">
              Best <span className="gradient-text">Full Stack Development</span> Course in Pune
            </h1>
            <p className="text-slate-400 text-base leading-relaxed mb-6">Build complete, production-ready web applications from scratch. Master the complete Full Stack toolchain — React, Node.js, MongoDB, REST APIs — and deploy real projects in 4.5 months.</p>
            <div className="flex flex-wrap gap-4 mb-8 text-sm">
              <span className="flex items-center gap-2 text-slate-300"><Clock size={14} className="text-brand-400" />4.5 Months</span>
              <span className="flex items-center gap-2 text-slate-300"><Users size={14} className="text-brand-400" />300+ Enrolled</span>
              <span className="flex items-center gap-2 text-slate-300"><Star size={14} fill="currentColor" className="text-amber-400" />4.8/5.0</span>
            </div>
            <div className="flex gap-3 flex-wrap">
              <Link href="/contact" className="btn-primary py-3 px-6"><Play size={16} fill="currentColor" />Book Free Demo</Link>
              <a href="#curriculum" className="btn-outline py-3 px-6">View Curriculum <ArrowRight size={16} /></a>
            </div>
          </div>
          <div><LeadForm courseOptions={['Full Stack Development']} /></div>
        </div>
      </section>
      <section id="curriculum" className="py-20 bg-section-gradient">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12"><h2 className="font-display font-bold text-3xl text-white">Course <span className="gradient-text">Curriculum</span></h2></div>
          <div className="space-y-4">
            {curriculum.map((mod, i) => (
              <details key={i} className="glass-card">
                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer list-none">
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-lg bg-brand-600/15 text-brand-400 text-xs font-bold flex items-center justify-center flex-shrink-0">{String(i+1).padStart(2,'0')}</span>
                    <div><span className="text-xs text-slate-500">{mod.module}</span><h3 className="font-display font-semibold text-white text-sm">{mod.title}</h3></div>
                  </div>
                  <span className="text-xs text-slate-400 flex-shrink-0 ml-4">{mod.duration}</span>
                </summary>
                <div className="px-6 pb-5 pt-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {mod.topics.map(t => <span key={t} className="flex items-center gap-1.5 text-xs text-slate-400"><CheckCircle size={11} className="text-brand-400 flex-shrink-0" />{t}</span>)}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20"><div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"><FAQSection items={faqs} /></div></section>
    </>
  )
}
