import type { Metadata } from 'next'
import Link from 'next/link'
import { Clock, Users, Star, CheckCircle, ArrowRight, Play } from 'lucide-react'
import LeadForm from '@/components/ui/LeadForm'
import FAQSection from '@/components/ui/FAQSection'

export const metadata: Metadata = {
  title: 'Data Analytics Course in Pune | SQL, Power BI, Tableau Training | SkillNest',
  description: 'Join the best Data Analytics Course in Pune. Learn Excel, SQL, Power BI, Tableau and Python with hands-on projects and placement assistance at SkillNest Tech Solutions.',
  keywords: ['Data Analytics Course in Pune', 'SQL Training Pune', 'Power BI Course Pune'],
}

const curriculum = [
  { module: 'Module 1', title: 'Excel for Data Analysis', topics: ['Advanced Excel functions', 'Pivot tables & charts', 'Data cleaning in Excel', 'VLOOKUP & INDEX-MATCH', 'Excel dashboards'], duration: '1.5 weeks' },
  { module: 'Module 2', title: 'SQL & Databases', topics: ['SQL fundamentals', 'Joins & subqueries', 'Aggregate functions', 'Window functions', 'Database design basics'], duration: '2 weeks' },
  { module: 'Module 3', title: 'Power BI', topics: ['Power BI Desktop', 'DAX formulas', 'Data modelling', 'Interactive dashboards', 'Power BI Service & sharing'], duration: '2 weeks' },
  { module: 'Module 4', title: 'Tableau', topics: ['Tableau fundamentals', 'Calculated fields', 'Charts & visualizations', 'Tableau dashboards', 'Publishing & sharing'], duration: '1.5 weeks' },
  { module: 'Module 5', title: 'Python for Analytics', topics: ['Python basics', 'Pandas for data manipulation', 'NumPy & statistics', 'Matplotlib & Seaborn', 'Exploratory data analysis'], duration: '2 weeks' },
  { module: 'Module 6', title: 'Business Analytics & Projects', topics: ['Business analytics concepts', 'Case study analysis', 'Dashboard project', 'Presentation skills', 'Interview preparation'], duration: '5 weeks' },
]

const faqs = [
  { q: 'Do I need coding experience for Data Analytics?', a: 'No. We start with Excel and SQL — no prior coding needed. Python is introduced gradually in later modules.' },
  { q: 'What jobs can I get after this course?', a: 'Data Analyst, Business Analyst, MIS Executive, Reporting Analyst, Power BI Developer, and similar roles across industries.' },
  { q: 'How is this different from a Data Science course?', a: 'Data Analytics focuses on understanding and presenting existing data using SQL, Excel, and BI tools. Data Science involves building predictive models using machine learning — a more advanced path.' },
]

export default function DataAnalyticsPage() {
  return (
    <>
      <section className="relative pt-28 pb-16 bg-hero-gradient grid-bg overflow-hidden">
        <div className="glow-dot w-[500px] h-[500px] bg-brand-600/12 top-0 right-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start relative">
          <div>
            <div className="section-label mb-4">Data Analytics Program</div>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-4 leading-tight">
              Best <span className="gradient-text">Data Analytics Course</span> in Pune
            </h1>
            <p className="text-slate-400 text-base leading-relaxed mb-6">Excel, SQL, Power BI, Tableau and Python — become a data analyst who turns raw data into clear business insights. 3.5-month job-oriented program with 400+ students placed.</p>
            <div className="flex flex-wrap gap-4 mb-8 text-sm">
              <span className="flex items-center gap-2 text-slate-300"><Clock size={14} className="text-brand-400" />3.5 Months</span>
              <span className="flex items-center gap-2 text-slate-300"><Users size={14} className="text-brand-400" />400+ Enrolled</span>
              <span className="flex items-center gap-2 text-slate-300"><Star size={14} fill="currentColor" className="text-amber-400" />4.8/5.0</span>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {['Excel & Pivot Tables','SQL & Databases','Power BI Dashboards','Tableau Visualizations','Python & Pandas','Business Analytics','Real Case Studies','Placement Support'].map(t => (
                <span key={t} className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle size={14} className="text-green-400 flex-shrink-0" />{t}</span>
              ))}
            </div>
            <div className="flex gap-3 flex-wrap">
              <Link href="/contact" className="btn-primary py-3 px-6"><Play size={16} fill="currentColor" />Book Free Demo</Link>
              <a href="#curriculum" className="btn-outline py-3 px-6">View Curriculum <ArrowRight size={16} /></a>
            </div>
          </div>
          <div><LeadForm courseOptions={['Data Analytics']} /></div>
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
