import type { Metadata } from 'next'
import Link from 'next/link'
import { Clock, Users, Star, CheckCircle, ArrowRight, Play, ShieldCheck, Briefcase } from 'lucide-react'
import LeadForm from '@/components/ui/LeadForm'
import FAQSection from '@/components/ui/FAQSection'

export const metadata: Metadata = {
  title: 'Cloud Computing Course in Pune | AWS, Azure & GCP Training | SkillNest',
  description: 'Best Cloud Computing Course in Pune. Learn AWS, Microsoft Azure and Google Cloud Platform with hands-on labs, real projects and certification prep at SkillNest Tech Solutions.',
  keywords: ['Cloud Computing Course in Pune', 'AWS Training in Pune', 'Azure Training Institute Pune', 'GCP Training Pune', 'Cloud Computing Certification Pune'],
  alternates: { canonical: 'https://skillnesttech.com/courses/cloud-computing' },
}

const curriculum = [
  { module: 'Module 1', title: 'Cloud Computing Fundamentals', topics: ['What is Cloud Computing', 'IaaS, PaaS, SaaS models', 'Public, Private & Hybrid Cloud', 'Cloud architecture', 'Virtualisation concepts', 'Cloud security basics'], duration: '1 week' },
  { module: 'Module 2', title: 'Amazon Web Services (AWS)', topics: ['AWS Global Infrastructure', 'EC2 & S3', 'IAM & VPC', 'Route 53 & Load Balancers', 'Auto Scaling & RDS', 'CloudWatch, Lambda & CloudFormation'], duration: '3 weeks' },
  { module: 'Module 3', title: 'Microsoft Azure', topics: ['Azure Fundamentals & VMs', 'Azure Storage & Networking', 'Azure Active Directory', 'Azure App Services & SQL', 'Azure Security Center & Monitoring', 'Azure Kubernetes Service (AKS)'], duration: '3 weeks' },
  { module: 'Module 4', title: 'Google Cloud Platform (GCP)', topics: ['GCP Fundamentals & Compute Engine', 'Cloud Storage & VPC', 'Cloud Functions & Cloud Run', 'Kubernetes Engine (GKE)', 'BigQuery & Data Analytics', 'IAM, Security & AI/ML Services'], duration: '2 weeks' },
  { module: 'Module 5', title: 'Cloud Security & DevOps Integration', topics: ['IAM & access management', 'Cloud security best practices', 'Network security & compliance', 'Docker & Kubernetes basics', 'CI/CD integration', 'Infrastructure as Code with Terraform'], duration: '2 weeks' },
  { module: 'Module 6', title: 'Real-World Cloud Projects', topics: ['Highly available web app on AWS', 'Multi-cloud deployment', 'Kubernetes cluster setup', 'Cloud monitoring dashboard', 'Disaster recovery implementation', 'Secure enterprise cloud network'], duration: '3 weeks' },
]

const certifications = [
  'AWS Certified Cloud Practitioner',
  'AWS Solutions Architect Associate',
  'Microsoft Azure Fundamentals (AZ-900)',
  'Microsoft Azure Administrator (AZ-104)',
  'Google Cloud Digital Leader',
  'Associate Cloud Engineer (GCP)',
]

const careers = ['Cloud Engineer', 'AWS Cloud Engineer', 'Azure Administrator', 'GCP Engineer', 'Cloud Support Engineer', 'DevOps Engineer', 'Site Reliability Engineer (SRE)', 'Cloud Architect', 'Infrastructure Engineer', 'Cloud Consultant']

const faqs = [
  { q: 'Is Cloud Computing a good career in 2026?', a: 'Yes. Cloud Computing is one of the fastest-growing IT domains globally, with strong demand for AWS, Azure and GCP professionals across all industries.' },
  { q: 'Do I need coding knowledge for this course?', a: 'Basic computer knowledge is sufficient. The course starts from fundamentals and progressively covers advanced cloud concepts with hands-on labs.' },
  { q: 'Which cloud platform should I learn first?', a: 'AWS is recommended for beginners due to its market share, but our program covers all three — AWS, Azure and GCP — to maximise your career options.' },
  { q: 'Will I get placement assistance?', a: 'Yes. SkillNest provides resume support, mock interviews and connections to our 100+ hiring partners for all Cloud Computing graduates.' },
]

export default function CloudComputingCoursePage() {
  return (
    <>
      <section className="relative pt-28 pb-16 bg-hero-gradient grid-bg overflow-hidden">
        <div className="glow-dot w-[500px] h-[500px] bg-brand-600/12 top-0 right-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start relative">
          <div>
            <div className="section-label mb-4">Cloud Computing Program</div>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-4 leading-tight">
              Best <span className="gradient-text">Cloud Computing Course</span> in Pune — AWS, Azure &amp; GCP
            </h1>
            <p className="text-slate-400 text-base leading-relaxed mb-6">
              Master the world&apos;s three leading cloud platforms — Amazon Web Services, Microsoft Azure and Google Cloud Platform — through hands-on labs, real projects and expert-led training designed to launch your cloud engineering career.
            </p>
            <div className="flex flex-wrap gap-4 mb-8 text-sm">
              <span className="flex items-center gap-2 text-slate-300"><Clock size={14} className="text-brand-400" />4 Months</span>
              <span className="flex items-center gap-2 text-slate-300"><Users size={14} className="text-brand-400" />200+ Enrolled</span>
              <span className="flex items-center gap-2 text-slate-300"><Star size={14} fill="currentColor" className="text-amber-400" />4.8/5.0</span>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {['AWS Core Services', 'Microsoft Azure', 'Google Cloud (GCP)', 'Cloud Security', 'DevOps Integration', 'Terraform & IaC', 'Real Cloud Projects', 'Certification Prep'].map(t => (
                <span key={t} className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircle size={14} className="text-green-400 flex-shrink-0" />{t}
                </span>
              ))}
            </div>
            <div className="flex gap-3 flex-wrap">
              <Link href="/contact" className="btn-primary py-3 px-6"><Play size={16} fill="currentColor" />Book Free Demo</Link>
              <a href="#curriculum" className="btn-outline py-3 px-6">View Curriculum <ArrowRight size={16} /></a>
            </div>
          </div>
          <div><LeadForm courseOptions={['Cloud Computing']} /></div>
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" className="py-20 bg-section-gradient">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label">Curriculum</div>
            <h2 className="font-display font-bold text-3xl text-white mb-4">What You&apos;ll <span className="gradient-text">Learn</span></h2>
          </div>
          <div className="space-y-4">
            {curriculum.map((mod, i) => (
              <details key={i} className="glass-card">
                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer list-none">
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-lg bg-brand-600/15 text-brand-400 text-xs font-bold flex items-center justify-center flex-shrink-0">{String(i+1).padStart(2,'0')}</span>
                    <div>
                      <span className="text-xs text-slate-500">{mod.module}</span>
                      <h3 className="font-display font-semibold text-white text-sm">{mod.title}</h3>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 flex-shrink-0 ml-4">{mod.duration}</span>
                </summary>
                <div className="px-6 pb-5 pt-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {mod.topics.map(t => (
                    <span key={t} className="flex items-center gap-1.5 text-xs text-slate-400">
                      <CheckCircle size={11} className="text-brand-400 flex-shrink-0" />{t}
                    </span>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Careers */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
          <div className="glass-card p-7">
            <div className="w-12 h-12 rounded-xl bg-brand-600/12 border border-brand-600/18 flex items-center justify-center mb-4 text-brand-400">
              <ShieldCheck size={22} />
            </div>
            <h3 className="font-display font-bold text-white text-lg mb-4">Certification Preparation</h3>
            <div className="space-y-2.5">
              {certifications.map(c => (
                <span key={c} className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircle size={14} className="text-green-400 flex-shrink-0" />{c}
                </span>
              ))}
            </div>
          </div>
          <div className="glass-card p-7">
            <div className="w-12 h-12 rounded-xl bg-accent-700/12 border border-accent-600/18 flex items-center justify-center mb-4 text-accent-400">
              <Briefcase size={22} />
            </div>
            <h3 className="font-display font-bold text-white text-lg mb-4">Career Opportunities</h3>
            <div className="flex flex-wrap gap-2">
              {careers.map(c => (
                <span key={c} className="bg-white/5 border border-white/8 text-slate-400 text-xs px-3 py-1.5 rounded-full">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-section-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-3xl text-white">Cloud Computing <span className="gradient-text">FAQs</span></h2>
          </div>
          <FAQSection items={faqs} />
        </div>
      </section>
    </>
  )
}
