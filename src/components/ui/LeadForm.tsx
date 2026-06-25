'use client'
import { useState } from 'react'
import { ArrowRight, CheckCircle } from 'lucide-react'

interface LeadFormProps {
  title?: string
  subtitle?: string
  courseOptions?: string[]
}

const defaultCourses = ['DevOps Program', 'Data Analytics', 'Data Science', 'Full Stack Development', 'Cloud Computing', 'Corporate Training']

export default function LeadForm({ title = 'Book a Free Demo Class', subtitle = 'Get a counsellor call within 24 hours.', courseOptions }: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', course: '', message: '' })

  const courses = courseOptions ?? defaultCourses

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.email) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="glass-card p-8 text-center">
        <CheckCircle size={48} className="text-green-400 mx-auto mb-4" />
        <h3 className="font-display font-bold text-white text-xl mb-2">You&apos;re All Set!</h3>
        <p className="text-slate-400 text-sm">Our counsellor will call you at <strong className="text-white">{form.phone}</strong> within 24 hours.</p>
      </div>
    )
  }

  return (
    <div className="glass-card p-7">
      <h3 className="font-display font-bold text-white text-lg mb-1">{title}</h3>
      <p className="text-slate-400 text-sm mb-5">{subtitle}</p>
      <div className="space-y-3">
        <input className="input-field" type="text" placeholder="Full Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input className="input-field" type="tel" placeholder="Phone / WhatsApp *" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <input className="input-field" type="email" placeholder="Email Address *" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <select className="input-field" value={form.course} onChange={e => setForm({ ...form, course: e.target.value })}>
          <option value="">Select Course</option>
          {courses.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <textarea className="input-field resize-none" rows={3} placeholder="Any questions? (optional)" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
        <button onClick={handleSubmit} className="btn-primary w-full justify-center py-3">
          Book Free Demo <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
