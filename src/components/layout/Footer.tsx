import Link from 'next/link'
import Image from 'next/image'
import { Mail, MapPin, Phone, Linkedin, Twitter, Youtube, Instagram } from 'lucide-react'

const footerCourses = [
  { name: 'DevOps Program', href: '/courses/devops' },
  { name: 'Data Analytics', href: '/courses/data-analytics' },
  { name: 'Data Science', href: '/courses/data-science' },
  { name: 'Full Stack Development', href: '/courses/full-stack' },
  { name: 'Cloud Computing', href: '/courses/cloud-computing' },
  { name: 'Corporate Training', href: '/corporate-training' },
]

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Courses', href: '/courses' },
  { name: 'Placement Assistance', href: '/placement-assistance' },
  { name: 'Career Guidance', href: '/career-guidance' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact Us', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-white/5 pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="logo-wrap inline-flex mb-5">
              <Image
                src="/logo.png"
                alt="SkillNest Tech Solutions"
                width={160}
                height={44}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed mb-5">
              Pune&apos;s leading IT training institute. Job-oriented programs in DevOps, Data Analytics, Data Science, Full Stack Development, and Cloud Computing.
            </p>

            <div className="space-y-2.5">
              <a href="tel:+917058540625" className="flex items-start gap-2.5 text-slate-500 hover:text-brand-400 text-sm transition-colors">
                <Phone size={15} className="text-brand-400 flex-shrink-0 mt-0.5" />
                +91 70585 40625
              </a>
              <a href="mailto:skillnestinfo98@gmail.com" className="flex items-start gap-2.5 text-slate-500 hover:text-brand-400 text-sm transition-colors">
                <Mail size={15} className="text-brand-400 flex-shrink-0 mt-0.5" />
                skillnestinfo98@gmail.com
              </a>
              <div className="flex items-start gap-2.5 text-slate-500 text-sm">
                <MapPin size={15} className="text-brand-400 flex-shrink-0 mt-0.5" />
                <span>4th Floor, PMT Bus Stop, Office No 29, B-Wing, near Karve Nagar, Pune, Maharashtra 411052</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-3 mt-5">
              {[
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Youtube, href: '#', label: 'YouTube' },
                { icon: Twitter, href: '#', label: 'Twitter' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-slate-400 hover:text-brand-400 hover:bg-brand-600/10 hover:border-brand-600/30 transition-all"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-widest mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-slate-500 hover:text-brand-400 text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-widest mb-5">Our Courses</h3>
            <ul className="space-y-2.5">
              {footerCourses.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="text-slate-500 hover:text-brand-400 text-sm transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact CTA */}
          <div>
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-widest mb-5">Get In Touch</h3>
            <p className="text-slate-500 text-sm mb-4 leading-relaxed">Ready to start your IT career? Book a free demo class today.</p>
            <Link href="/contact" className="btn-primary text-sm py-2.5 px-5 mb-4 w-full justify-center">
              Book Free Demo
            </Link>
            <a
              href="https://wa.me/917058540625?text=Hi%20SkillNest!%20I%20want%20to%20know%20more%20about%20your%20courses."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-600/15 border border-green-600/25 text-green-400 text-sm font-semibold py-2.5 px-5 rounded-lg hover:bg-green-600/25 transition-colors w-full"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.122.549 4.116 1.515 5.854L.057 23.27a.75.75 0 0 0 .918.937l5.56-1.459A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.721 9.721 0 0 1-4.96-1.355l-.355-.211-3.685.967.984-3.596-.232-.37A9.72 9.72 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/></svg>
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs">© 2026 SkillNest Tech Solutions. All rights reserved.</p>
          <p className="text-slate-600 text-xs">4th Floor, PMT Bus Stop, Office No 29, B-Wing, near Karve Nagar, Pune 411052</p>
        </div>
      </div>
    </footer>
  )
}
