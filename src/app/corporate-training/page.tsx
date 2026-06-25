import type { Metadata } from 'next'
import Link from 'next/link'
import { Building2, Users, CheckCircle, ArrowRight, Target, Clock, Award } from 'lucide-react'
import LeadForm from '@/components/ui/LeadForm'

export const metadata: Metadata = {
  title: 'Corporate IT Training in Pune | Team Upskilling | SkillNest Tech Solutions',
  description: 'Customised corporate IT training programs in Pune for teams and organisations. DevOps, Cloud, Data Science and Full Stack workshops tailored to your business needs.',
}

const programs = [
  { title: 'DevOps & Cloud Transformation', desc: 'Upskill your engineering teams on Docker, Kubernetes, CI/CD pipelines, AWS, Azure and infrastructure automation.', topics: ['Docker & Kubernetes', 'CI/CD Pipelines', 'AWS & Azure', 'Terraform & Ansible', 'Cloud Security'] },
  { title: 'Data Analytics & Business Intelligence', desc: 'Help your business and operations teams make better decisions with SQL, Power BI, Excel and Python analytics.', topics: ['SQL & Excel', 'Power BI & Tableau', 'Python Analytics', 'Dashboard Design', 'Business Analytics'] },
  { title: 'Full Stack Development', desc: 'Train your development teams on modern web technologies — React, Node.js, REST APIs and cloud deployment.', topics: ['React & JavaScript', 'Node.js & Express', 'MongoDB & APIs', 'Git Workflows', 'Deployment'] },
  { title: 'Cloud Computing & Architecture', desc: 'Build cloud literacy across your organisation with AWS, Azure and GCP training for technical and non-technical staff.', topics: ['AWS Fundamentals', 'Azure Services', 'Google Cloud', 'Cloud Security', 'Cost Optimisation'] },
  { title: 'Data Science & AI Literacy', desc: 'Introduce machine learning concepts, data strategy and AI tools to technical leads and product teams.', topics: ['Python & ML Basics', 'AI Applications', 'Data Strategy', 'Model Concepts', 'Business AI Use Cases'] },
]

const benefits = [
  { icon: Target, title: 'Customised Curriculum', desc: 'Training content is tailored to your team\'s current skill level, tools, and business objectives.' },
  { icon: Users, title: 'Group & Batch Training', desc: 'Flexible group sessions — onsite at your office or online — designed around your team\'s schedule.' },
  { icon: Clock, title: 'Flexible Duration', desc: 'From intensive 2-day workshops to 8-week upskilling programs, we adapt to your timeline.' },
  { icon: Award, title: 'Certification Support', desc: 'Help your team earn industry-recognised certifications in AWS, Azure, GCP and other platforms.' },
]

export default function CorporateTrainingPage() {
  return (
    <>
      <section className="relative pt-28 pb-16 bg-hero-gradient grid-bg overflow-hidden">
        <div className="glow-dot w-[400px] h-[400px] bg-brand-600/12 top-0 right-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start relative">
          <div>
            <div className="section-label mb-4">Corporate Training</div>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-4 leading-tight">
              Corporate IT Training <span className="gradient-text">Tailored for Your Team</span>
            </h1>
            <p className="text-slate-400 text-base leading-relaxed mb-6">
              SkillNest Tech Solutions designs and delivers customised IT training programs for companies and teams across Pune and Maharashtra. Whether you need to upskill your engineers on DevOps, introduce cloud literacy, or build data analytics capability — we build the program around your goals.
            </p>
            <div className="space-y-3 mb-8">
              {['Customised curriculum for your tech stack', 'Onsite or online delivery — your choice', 'Expert trainers with real industry experience', 'Group discounts for teams of 10+', 'Post-training support and assessment', 'Certification guidance included'].map(t => (
                <span key={t} className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircle size={14} className="text-green-400 flex-shrink-0" />{t}
                </span>
              ))}
            </div>
            <div className="flex gap-3 flex-wrap">
              <Link href="/contact" className="btn-primary py-3 px-6">Get a Custom Quote <ArrowRight size={16} /></Link>
              <a href="tel:+917058540625" className="btn-outline py-3 px-6">📞 +91 70585 40625</a>
            </div>
          </div>
          <div>
            <LeadForm
              title="Request Corporate Training"
              subtitle="Tell us about your team and we'll design a program around your needs."
              courseOptions={['DevOps & Cloud', 'Data Analytics & BI', 'Full Stack Development', 'Cloud Computing', 'Data Science & AI', 'Custom Program']}
            />
          </div>
        </div>
      </section>

      {/* Why Corporate Training */}
      <section className="py-20 bg-section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="section-label">Why SkillNest Corporate</div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              Training That Fits <span className="gradient-text">Your Organisation</span>
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">We don&apos;t deliver off-the-shelf content. Every corporate program is scoped, customised and delivered for your specific team and business context.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map(({ icon: Icon, title, desc }) => (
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

      {/* Programs */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label">Training Programs</div>
            <h2 className="font-display font-bold text-3xl text-white mb-4">Popular <span className="gradient-text">Corporate Programs</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map(p => (
              <div key={p.title} className="glass-card glass-card-hover p-6">
                <div className="w-10 h-10 rounded-lg bg-brand-600/12 border border-brand-600/18 flex items-center justify-center text-brand-400 mb-4">
                  <Building2 size={20} />
                </div>
                <h3 className="font-display font-bold text-white text-base mb-2">{p.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.topics.map(t => (
                    <span key={t} className="text-xs bg-white/5 border border-white/8 text-slate-400 px-2.5 py-1 rounded-full">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/contact" className="btn-primary px-8 py-3">Discuss Your Requirements <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
