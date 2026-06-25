import Link from 'next/link'
import { ArrowRight, Clock, Users, Star } from 'lucide-react'
import type { ReactNode } from 'react'

interface CourseCardProps {
  title: string
  description: string
  duration: string
  students: string
  rating: string
  topics: string[]
  href: string
  badge?: string
  icon?: ReactNode
}

export default function CourseCard({ title, description, duration, students, rating, topics, href, badge, icon }: CourseCardProps) {
  return (
    <div className="glass-card glass-card-hover p-6 flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div className="w-11 h-11 rounded-xl bg-brand-600/15 border border-brand-600/20 flex items-center justify-center text-brand-400">
          {icon}
        </div>
        {badge && (
          <span className="text-xs bg-accent-700/15 text-accent-400 border border-accent-600/20 px-3 py-1 rounded-full font-semibold">{badge}</span>
        )}
      </div>
      <h3 className="font-display font-bold text-white text-lg mb-2">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{description}</p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {topics.slice(0, 6).map(t => (
          <span key={t} className="text-xs bg-white/5 text-slate-400 border border-white/8 px-2.5 py-1 rounded-full">{t}</span>
        ))}
      </div>
      <div className="flex items-center gap-4 text-xs text-slate-500 mb-4 pt-3 border-t border-white/5">
        <span className="flex items-center gap-1.5"><Clock size={12} className="text-brand-400" />{duration}</span>
        <span className="flex items-center gap-1.5"><Users size={12} className="text-brand-400" />{students}</span>
        <span className="flex items-center gap-1.5"><Star size={12} fill="currentColor" className="text-amber-400" />{rating}</span>
      </div>
      <Link href={href} className="btn-primary py-2.5 justify-center text-sm">
        View Course <ArrowRight size={15} />
      </Link>
    </div>
  )
}
