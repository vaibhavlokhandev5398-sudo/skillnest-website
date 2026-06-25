import type { Metadata } from 'next'
import Link from 'next/link'
import { Clock, Users, Star, CheckCircle, ArrowRight, Play } from 'lucide-react'
import LeadForm from '@/components/ui/LeadForm'
import FAQSection from '@/components/ui/FAQSection'

export const metadata: Metadata = {
  title: 'Data Science Course in Pune | Machine Learning & AI Training | SkillNest',
  description: 'Join the best Data Science Institute in Pune. Learn Python, Statistics, Machine Learning, Deep Learning, NLP and AI with real projects and Data Science Certification at SkillNest.',
  keywords: ['Data Science Institute in Pune', 'Data Science Certification Pune', 'Machine Learning Course Pune'],
}

const curriculum = [
  { module: 'Module 1', title: 'Python Programming', topics: ['Python fundamentals', 'Data structures', 'Functions & OOP', 'NumPy & Pandas', 'File handling & APIs'], duration: '2 weeks' },
  { module: 'Module 2', title: 'Statistics & Mathematics', topics: ['Descriptive statistics', 'Probability theory', 'Distributions', 'Hypothesis testing', 'Correlation & regression'], duration: '2 weeks' },
  { module: 'Module 3', title: 'Data Visualisation', topics: ['Matplotlib & Seaborn', 'Plotly interactive charts', 'EDA techniques', 'Storytelling with data', 'Tableau basics'], duration: '1.5 weeks' },
  { module: 'Module 4', title: 'Machine Learning', topics: ['Supervised learning', 'Unsupervised learning', 'Decision trees & random forests', 'SVM & KNN', 'Model evaluation & tuning'], duration: '3 weeks' },
  { module: 'Module 5', title: 'Deep Learning & NLP', topics: ['Neural networks', 'TensorFlow & Keras', 'CNNs for image data', 'RNNs & LSTM', 'NLP & text classification'], duration: '3 weeks' },
  { module: 'Module 6', title: 'AI Fundamentals & Projects', topics: ['AI overview & applications', 'Model deployment basics', 'Capstone project', 'Portfolio building', 'Interview preparation'], duration: '3.5 weeks' },
]

const faqs = [
  { q: 'What background do I need for Data Science?', a: 'Basic math and some comfort with computers helps, but no prior coding or data science experience is required. We start from fundamentals.' },
  { q: 'What is the average salary for a Data Scientist in Pune?', a: 'Entry-level Data Scientists in Pune earn ₹5–8 LPA. Experienced professionals with ML skills can earn ₹12–25 LPA.' },
  { q: 'What certification will I get?', a: 'You will receive a SkillNest course completion certificate. We also guide you through relevant industry certifications during the program.' },
]

export default function DataSciencePage() {
  return (
    <>
      <section className="relative pt-28 pb-16 bg-hero-gradient grid-bg overflow-hidden">
        <div className="glow-dot w-[500px] h-[500px] bg-accent-700/10 top-0 right-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start relative">
          <div>
            <div className="section-label mb-4">Data Science Program</div>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-4 leading-tight">
              Best <span className="gradient-text">Data Science Course</span> in Pune — Python to AI
            </h1>
            <p className="text-slate-400 text-base leading-relaxed mb-6">Python, Statistics, Machine Learning, Deep Learning, NLP and AI fundamentals — become a Data Scientist with a strong project portfolio. 5-month job-oriented program at Pune&apos;s top Data Science Institute.</p>
            <div className="flex flex-wrap gap-4 mb-8 text-sm">
              <span className="flex items-center gap-2 text-slate-300"><Clock size={14} className="text-brand-400" />5 Months</span>
              <span className="flex items-center gap-2 text-slate-300"><Users size={14} className="text-brand-400" />350+ Enrolled</span>
              <span className="flex items-center gap-2 text-slate-300"><Star size={14} fill="currentColor" className="text-amber-400" />4.8/5.0</span>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {['Python & Statistics','Machine Learning','Deep Learning','Natural Language Processing','AI Fundamentals','Data Visualisation','Capstone Projects','Placement Support'].map(t => (
                <span key={t} className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle size={14} className="text-green-400 flex-shrink-0" />{t}</span>
              ))}
            </div>
            <div className="flex gap-3 flex-wrap">
              <Link href="/contact" className="btn-primary py-3 px-6"><Play size={16} fill="currentColor" />Book Free Demo</Link>
              <a href="#curriculum" className="btn-outline py-3 px-6">View Curriculum <ArrowRight size={16} /></a>
            </div>
          </div>
          <div><LeadForm courseOptions={['Data Science']} /></div>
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
