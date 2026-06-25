import type { Metadata } from 'next'
import { Server, BarChart3, Brain, Code2, Cloud, ArrowRight, CheckCircle } from 'lucide-react'
import CourseCard from '@/components/ui/CourseCard'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'IT Courses in Pune | DevOps, Data Science, Full Stack & Cloud Computing',
  description: 'Explore all job-oriented IT courses at SkillNest Tech Solutions Pune — DevOps, Data Analytics, Data Science, Full Stack Development and Cloud Computing with placement assistance.',
}

const allCourses = [
  { title: 'DevOps Program', description: 'Master Linux, Git, Docker, Kubernetes, Jenkins, Terraform, Ansible, AWS, Azure and CI/CD pipelines through hands-on labs and real projects.', duration: '4.5 Months', students: '500+ enrolled', rating: '4.9', topics: ['Linux', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'AWS', 'Azure'], href: '/courses/devops', badge: '🔥 Most Popular', icon: <Server size={22} /> },
  { title: 'Data Analytics Program', description: 'Excel, SQL, Power BI, Tableau and Python — become a data analyst who turns raw numbers into clear business insights and dashboards.', duration: '3.5 Months', students: '400+ enrolled', rating: '4.8', topics: ['Excel', 'SQL', 'Power BI', 'Tableau', 'Python', 'Visualization'], href: '/courses/data-analytics', icon: <BarChart3 size={22} /> },
  { title: 'Data Science Program', description: 'Python, Statistics, Machine Learning, Deep Learning, NLP and AI fundamentals with real-world capstone projects and certification prep.', duration: '5 Months', students: '350+ enrolled', rating: '4.8', topics: ['Python', 'Statistics', 'Machine Learning', 'Deep Learning', 'NLP', 'AI'], href: '/courses/data-science', badge: '🤖 Future-Ready', icon: <Brain size={22} /> },
  { title: 'Full Stack Development', description: 'Build complete, deployable web applications using React, Node.js, Express, MongoDB and REST APIs with deployment on cloud platforms.', duration: '4.5 Months', students: '300+ enrolled', rating: '4.8', topics: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB'], href: '/courses/full-stack', icon: <Code2 size={22} /> },
  { title: 'Cloud Computing Program', description: 'Master AWS, Microsoft Azure and Google Cloud Platform with hands-on labs, real cloud projects, and preparation for industry certifications.', duration: '4 Months', students: '200+ enrolled', rating: '4.8', topics: ['AWS', 'Azure', 'Google Cloud', 'Cloud Security', 'Kubernetes', 'Terraform'], href: '/courses/cloud-computing', badge: '☁️ In Demand', icon: <Cloud size={22} /> },
]

export default function CoursesPage() {
  return (
    <>
      <section className="relative pt-28 pb-16 bg-hero-gradient grid-bg overflow-hidden">
        <div className="glow-dot w-[400px] h-[400px] bg-brand-600/12 top-0 right-0" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="section-label mb-4">Our Programs</div>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-5">
            5 Job-Oriented <span className="gradient-text">IT Courses in Pune</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">Every program is built around what employers actually hire for — with real projects, live mentorship, and placement support included.</p>
        </div>
      </section>

      <section className="py-20 bg-section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allCourses.map((course) => <CourseCard key={course.href} {...course} />)}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display font-bold text-2xl text-white mb-4">Not Sure Which Course to Choose?</h2>
          <p className="text-slate-400 mb-6 text-sm">Talk to our counsellors for free — we will assess your background and recommend the best fit.</p>
          <Link href="/career-guidance" className="btn-primary px-8">Get Free Career Guidance <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  )
}
