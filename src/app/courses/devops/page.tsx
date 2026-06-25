import type { Metadata } from 'next'
import Link from 'next/link'
import { Clock, Users, Star, CheckCircle, ArrowRight, Play } from 'lucide-react'
import LeadForm from '@/components/ui/LeadForm'
import FAQSection from '@/components/ui/FAQSection'

export const metadata: Metadata = {
  title: 'Best DevOps Course in Pune | DevOps Certification Training | SkillNest',
  description: 'Join the best DevOps Training in Pune. Learn Linux, Docker, Kubernetes, Jenkins, Terraform, AWS & Azure with real projects and placement assistance at SkillNest Tech Solutions.',
  keywords: ['DevOps Training in Pune', 'Best DevOps Course in Pune', 'DevOps Certification Pune'],
  alternates: { canonical: 'https://skillnesttech.com/courses/devops' },
}

const curriculum = [
  { module: 'Module 1', title: 'Linux & Shell Scripting', topics: ['Linux file system & commands', 'Shell scripting', 'Process management', 'Networking basics', 'SSH & security'], duration: '2 weeks' },
  { module: 'Module 2', title: 'Git & GitHub', topics: ['Version control concepts', 'Branching strategies', 'Pull requests & code review', 'GitHub Actions basics', 'Git workflows'], duration: '1 week' },
  { module: 'Module 3', title: 'Docker & Containerisation', topics: ['Docker architecture', 'Dockerfile & images', 'Docker Compose', 'Container networking', 'Registry & Docker Hub'], duration: '2 weeks' },
  { module: 'Module 4', title: 'Kubernetes', topics: ['Pods, deployments & services', 'ConfigMaps & Secrets', 'Helm charts', 'Kubernetes networking', 'Cluster management'], duration: '3 weeks' },
  { module: 'Module 5', title: 'CI/CD with Jenkins', topics: ['Jenkins setup & jobs', 'Pipeline as code', 'Git integration', 'Automated testing', 'Deployment automation'], duration: '2 weeks' },
  { module: 'Module 6', title: 'Terraform & Ansible', topics: ['Infrastructure as Code', 'Terraform modules', 'Ansible playbooks', 'Configuration management', 'Cloud provisioning'], duration: '2 weeks' },
  { module: 'Module 7', title: 'AWS & Azure', topics: ['EC2, S3, VPC, IAM', 'Load balancers & auto scaling', 'Azure fundamentals', 'Cloud security', 'Cost management'], duration: '3 weeks' },
  { module: 'Module 8', title: 'Real Projects', topics: ['End-to-end CI/CD pipeline', 'Kubernetes cluster deployment', 'Multi-cloud infrastructure', 'Monitoring with CloudWatch', 'Portfolio building'], duration: '3 weeks' },
]

const faqs = [
  { q: 'Is DevOps a good career choice in 2026?', a: 'Yes. DevOps engineers are among the highest-paid IT professionals, with strong demand across Pune, Bangalore, Hyderabad, and remote roles.' },
  { q: 'Do I need prior IT experience?', a: 'Basic computer knowledge is sufficient. The course starts with Linux fundamentals and progresses to advanced DevOps tooling step by step.' },
  { q: 'Which certifications will I be prepared for?', a: 'AWS Certified Cloud Practitioner, AWS Solutions Architect Associate, and Kubernetes certifications — all guided within the program.' },
  { q: 'How long does the DevOps course take?', a: 'The program is 4.5 months with weekday and weekend batch options available to suit your schedule.' },
]

export default function DevOpsCoursePage() {
  return (
    <>
      <section className="relative pt-28 pb-16 bg-hero-gradient grid-bg overflow-hidden">
        <div className="glow-dot w-[500px] h-[500px] bg-brand-600/12 top-0 right-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start relative">
          <div>
            <div className="section-label mb-4">DevOps Program</div>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-4 leading-tight">
              Best <span className="gradient-text">DevOps Training</span> in Pune — Linux to Kubernetes
            </h1>
            <p className="text-slate-400 text-base leading-relaxed mb-6">Master the complete DevOps toolchain — Linux, Git, Docker, Kubernetes, Jenkins, Terraform, Ansible, AWS and Azure — through hands-on labs and production-ready projects in 4.5 months.</p>
            <div className="flex flex-wrap gap-4 mb-8 text-sm">
              <span className="flex items-center gap-2 text-slate-300"><Clock size={14} className="text-brand-400" />4.5 Months</span>
              <span className="flex items-center gap-2 text-slate-300"><Users size={14} className="text-brand-400" />500+ Enrolled</span>
              <span className="flex items-center gap-2 text-slate-300"><Star size={14} fill="currentColor" className="text-amber-400" />4.9/5.0</span>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {['Linux & Shell Scripting','Git & GitHub','Docker & Kubernetes','Jenkins CI/CD','Terraform & Ansible','AWS & Azure','Real Projects','Placement Support'].map(t => (
                <span key={t} className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle size={14} className="text-green-400 flex-shrink-0" />{t}</span>
              ))}
            </div>
            <div className="flex gap-3 flex-wrap">
              <Link href="/contact" className="btn-primary py-3 px-6"><Play size={16} fill="currentColor" />Book Free Demo</Link>
              <a href="#curriculum" className="btn-outline py-3 px-6">View Curriculum <ArrowRight size={16} /></a>
            </div>
          </div>
          <div><LeadForm courseOptions={['DevOps Program']} /></div>
        </div>
      </section>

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
                  {mod.topics.map(t => <span key={t} className="flex items-center gap-1.5 text-xs text-slate-400"><CheckCircle size={11} className="text-brand-400 flex-shrink-0" />{t}</span>)}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-3xl text-white">DevOps Course <span className="gradient-text">FAQs</span></h2>
          </div>
          <FAQSection items={faqs} />
        </div>
      </section>
    </>
  )
}
