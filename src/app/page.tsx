import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight, Star, Users, BookOpen, Award, TrendingUp, Shield, Clock, CheckCircle,
  Code2, BarChart3, Brain, Server, Briefcase, Play, ChevronRight, Quote, Cloud
} from 'lucide-react'
import CourseCard from '@/components/ui/CourseCard'
import LeadForm from '@/components/ui/LeadForm'
import FAQSection from '@/components/ui/FAQSection'
import { blogPosts as allBlogPosts } from '@/lib/blogData'

export const metadata: Metadata = {
  title: 'Best IT Training Institute in Pune | DevOps, Data Science, Full Stack & Cloud',
  description: 'SkillNest Tech Solutions — Pune\'s leading IT training institute. Job-oriented courses in DevOps, Data Analytics, Data Science, Full Stack Development & Cloud Computing with placement assistance.',
  alternates: { canonical: 'https://skillnesttech.com' },
}

const whyUs = [
  { icon: Users, title: 'Industry Expert Trainers', desc: 'Learn from working professionals with 10+ years experience in top IT companies and product firms.' },
  { icon: BookOpen, title: 'Live Training', desc: 'Real-time instructor-led sessions — not just recorded videos. Ask questions and get answers live.' },
  { icon: TrendingUp, title: 'Real Projects', desc: 'Work on 50+ industry-relevant projects that become the centerpiece of your resume and interviews.' },
  { icon: Briefcase, title: 'Placement Assistance', desc: 'Resume support, mock interviews, and direct referrals to 100+ hiring partners across Pune and India.' },
  { icon: Clock, title: 'Flexible Learning', desc: 'Weekday and weekend batches designed to fit around your college schedule or work commitments.' },
  { icon: Award, title: 'Certification Support', desc: 'Guided preparation for AWS, Azure, Google Cloud, and other industry-recognised certifications.' },
]

const courses = [
  {
    title: 'DevOps Program',
    description: 'Master the complete DevOps toolchain — Linux, Git, Docker, Kubernetes, Jenkins, Terraform, Ansible, AWS, Azure and CI/CD pipelines.',
    duration: '4.5 Months', students: '500+ enrolled', rating: '4.9',
    topics: ['Linux', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'AWS'],
    href: '/courses/devops', badge: '🔥 Most Popular', icon: <Server size={22} />,
  },
  {
    title: 'Data Analytics',
    description: 'Excel, SQL, Power BI, Tableau and Python — become a data analyst who can turn raw numbers into clear business decisions.',
    duration: '3.5 Months', students: '400+ enrolled', rating: '4.8',
    topics: ['Excel', 'SQL', 'Power BI', 'Tableau', 'Python', 'Visualization'],
    href: '/courses/data-analytics', icon: <BarChart3 size={22} />,
  },
  {
    title: 'Data Science Program',
    description: 'Python, Statistics, Machine Learning, Deep Learning, NLP and AI fundamentals with real-world capstone projects.',
    duration: '5 Months', students: '350+ enrolled', rating: '4.8',
    topics: ['Python', 'Statistics', 'Machine Learning', 'Deep Learning', 'NLP', 'AI'],
    href: '/courses/data-science', badge: '🤖 Future-Ready', icon: <Brain size={22} />,
  },
  {
    title: 'Full Stack Development',
    description: 'Build complete web apps from frontend to backend. Master React, Node.js, MongoDB and deploy production-ready applications.',
    duration: '4.5 Months', students: '300+ enrolled', rating: '4.8',
    topics: ['React', 'Node.js', 'MongoDB', 'JavaScript', 'REST APIs', 'Git'],
    href: '/courses/full-stack', icon: <Code2 size={22} />,
  },
  {
    title: 'Cloud Computing Program',
    description: 'Master AWS, Microsoft Azure, and Google Cloud Platform with hands-on labs, real cloud projects, and certification preparation.',
    duration: '4 Months', students: '200+ enrolled', rating: '4.8',
    topics: ['AWS', 'Azure', 'Google Cloud', 'Cloud Security', 'Kubernetes', 'Terraform'],
    href: '/courses/cloud-computing', badge: '☁️ In Demand', icon: <Cloud size={22} />,
  },
]

const stats = [
  { value: '1000+', label: 'Students Trained' },
  { value: '100+', label: 'Hiring Partners' },
  { value: '50+', label: 'Industry Projects' },
  { value: '95%', label: 'Student Satisfaction' },
]

const testimonials = [
  { name: 'Rahul Sharma', role: 'DevOps Engineer at Infosys', rating: 5, text: 'The DevOps course at SkillNest completely transformed my career. Within 2 months of completing the course, I landed a job at Infosys. The hands-on projects made all the difference in interviews.' },
  { name: 'Priya Patil', role: 'Data Analyst at TCS', rating: 5, text: 'I was a complete beginner when I joined the Data Analytics course. The instructors were patient and the curriculum was very industry-relevant. Now I\'m working at TCS as a Data Analyst.' },
  { name: 'Amit Kulkarni', role: 'Full Stack Developer at Startup', rating: 5, text: 'SkillNest\'s Full Stack course gave me everything I needed — React, Node.js, MongoDB, deployment. The project-based approach helped me build a strong portfolio that got me hired.' },
]

const faqs = [
  { q: 'Do I need prior programming experience to join?', a: 'No prior experience is required for most of our courses. We start from the basics and build up to advanced concepts through hands-on practice.' },
  { q: 'What batch timings are available?', a: 'We offer weekday batches (Monday–Friday), weekend batches (Saturday–Sunday), and fast-track batches. You can choose a timing that fits your schedule.' },
  { q: 'Is placement assistance guaranteed?', a: 'We provide strong placement support including resume building, interview preparation, and referrals to our 100+ hiring partners. While we cannot guarantee a job, our placement track record is excellent.' },
  { q: 'Will I get a certificate after completing the course?', a: 'Yes, you will receive a SkillNest course completion certificate. We also guide you through earning industry-recognised certifications like AWS, Azure, and Google Cloud.' },
  { q: 'Can working professionals join these courses?', a: 'Absolutely. We have flexible weekend and evening batches specifically designed for working professionals who want to upskill without disrupting their current job.' },
]

const blogPosts = allBlogPosts.slice(0, 3).map((p) => ({
  title: p.title, category: p.category, date: p.date, readTime: p.readTime, href: `/blog/${p.slug}`,
}))

const partnerLogos = ['Infosys', 'TCS', 'Wipro', 'Cognizant', 'Capgemini', 'HCL', 'Tech Mahindra', 'Persistent']

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative pt-28 pb-20 bg-hero-gradient grid-bg overflow-hidden min-h-[90vh] flex items-center">
        <div className="glow-dot w-[500px] h-[500px] bg-brand-600/12 top-[-100px] right-[-100px]" />
        <div className="glow-dot w-[300px] h-[300px] bg-accent-700/10 bottom-0 left-[10%]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center relative">
          <div>
            <div className="section-label mb-4">🏆 Pune&apos;s #1 IT Training Institute</div>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-white mb-5 leading-tight">
              Build Your Future in<br />
              <span className="gradient-text">Technology</span> with<br />
              Expert Training
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
              Master DevOps, Data Analytics, Data Science, Full Stack Development &amp; Cloud Computing through hands-on learning, real-world projects, and expert mentorship — in Pune.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link href="/courses" className="btn-primary px-8 py-3.5 text-base">
                <Play size={17} fill="currentColor" /> Explore Courses
              </Link>
              <Link href="/contact" className="btn-outline px-8 py-3.5 text-base">
                Book Free Demo <ArrowRight size={17} />
              </Link>
            </div>
            <div className="flex flex-wrap gap-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display font-extrabold text-2xl text-white">{s.value}</div>
                  <div className="text-xs text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div><LeadForm /></div>
        </div>
      </section>

      {/* ── Marquee ── */}
      <section className="py-6 border-y border-white/5 bg-dark-800/60 overflow-hidden">
        <div className="flex gap-10 animate-[marquee_30s_linear_infinite] whitespace-nowrap">
          {[...partnerLogos, ...partnerLogos].map((name, i) => (
            <span key={i} className="text-slate-600 font-semibold text-sm tracking-widest uppercase flex-shrink-0">{name}</span>
          ))}
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-20 bg-section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="section-label">Why SkillNest</div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              Why Students Choose <span className="gradient-text">SkillNest Tech Solutions</span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">We go beyond recorded videos to deliver real, job-ready training with practical outcomes.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item) => (
              <div key={item.title} className="glass-card glass-card-hover p-6">
                <div className="w-11 h-11 rounded-xl bg-brand-600/12 border border-brand-600/18 flex items-center justify-center text-brand-400 mb-4">
                  <item.icon size={22} />
                </div>
                <h3 className="font-display font-bold text-white text-base mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Courses ── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="section-label">Our Programs</div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              5 Job-Oriented Courses in <span className="gradient-text">Pune</span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">From DevOps to Cloud Computing — every program is built around what employers actually hire for.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => <CourseCard key={course.href} {...course} />)}
          </div>
          <div className="text-center mt-10">
            <Link href="/courses" className="btn-outline px-8 py-3">
              View All Courses <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Placement ── */}
      <section className="py-20 bg-section-gradient">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-8 md:p-12 text-center">
            <div className="section-label mb-4">Placement Support</div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              We Don&apos;t Just Train You — <span className="gradient-text">We Get You Hired</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto mb-8">Resume building, mock interviews, aptitude preparation, and direct referrals to 100+ hiring partners — all included in your training.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {[['100+', 'Hiring Partners'], ['95%', 'Placement Rate'], ['500+', 'Jobs Placed'], ['₹6 LPA', 'Avg. Package']].map(([v, l]) => (
                <div key={l} className="text-center">
                  <div className="font-display font-extrabold text-2xl text-white mb-1">{v}</div>
                  <div className="text-xs text-slate-500">{l}</div>
                </div>
              ))}
            </div>
            <Link href="/placement-assistance" className="btn-primary px-8 py-3">
              Learn About Placement <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="section-label">Student Stories</div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white">
              What Our <span className="gradient-text">Students Say</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="glass-card glass-card-hover p-6 flex flex-col">
                <Quote size={28} className="text-brand-400/40 mb-3" />
                <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-600 to-accent-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" className="text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 bg-section-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label">FAQ</div>
            <h2 className="font-display font-bold text-3xl text-white">Frequently Asked <span className="gradient-text">Questions</span></h2>
          </div>
          <FAQSection items={faqs} />
        </div>
      </section>

      {/* ── Blog Preview ── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="section-label">Blog</div>
              <h2 className="font-display font-bold text-3xl text-white">From Our <span className="gradient-text">Blog</span></h2>
            </div>
            <Link href="/blog" className="flex items-center gap-1 text-brand-400 hover:text-brand-300 text-sm font-medium transition-colors">
              View All <ChevronRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Link key={post.href} href={post.href} className="glass-card glass-card-hover p-6 flex flex-col">
                <span className="text-xs text-brand-400 font-semibold mb-2">{post.category}</span>
                <h3 className="font-display font-bold text-white text-base leading-snug mb-3 flex-1">{post.title}</h3>
                <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-white/5">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-16 bg-cta-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white mb-4">
            Ready to Start Your IT Career in Pune?
          </h2>
          <p className="text-indigo-200 text-lg mb-8">Join 1000+ students who transformed their careers with SkillNest Tech Solutions.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="bg-white text-brand-700 font-bold px-8 py-3.5 rounded-lg hover:bg-indigo-50 transition-colors flex items-center gap-2">
              Book Free Demo <ArrowRight size={16} />
            </Link>
            <a href="tel:+917058540625" className="border border-white/40 text-white font-bold px-8 py-3.5 rounded-lg hover:bg-white/10 transition-colors flex items-center gap-2">
              📞 +91 70585 40625
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
