'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, ChevronDown } from 'lucide-react'

const courses = [
  { name: 'DevOps Program', href: '/courses/devops' },
  { name: 'Data Analytics', href: '/courses/data-analytics' },
  { name: 'Data Science', href: '/courses/data-science' },
  { name: 'Full Stack Development', href: '/courses/full-stack' },
  { name: 'Cloud Computing', href: '/courses/cloud-computing' },
]

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Courses', href: '/courses', children: courses },
  { name: 'Corporate Training', href: '/corporate-training' },
  { name: 'Placement', href: '/placement-assistance' },
  { name: 'Career Guidance', href: '/career-guidance' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [coursesOpen, setCoursesOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-dark-800/95 backdrop-blur-xl border-b border-white/5 shadow-2xl' : 'bg-transparent'
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-18">

        {/* Logo — pill wrapper keeps the logo visible on transparent + dark backgrounds */}
        <Link href="/" className="logo-wrap">
          <Image
            src="/logo.png"
            alt="SkillNest Tech Solutions"
            width={170}
            height={46}
            className="h-9 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.name} className="relative group">
                <button
                  className="flex items-center gap-1 px-3 py-2 text-sm text-slate-300 hover:text-white font-medium transition-colors rounded-md hover:bg-white/5"
                  onMouseEnter={() => setCoursesOpen(true)}
                  onMouseLeave={() => setCoursesOpen(false)}
                >
                  {link.name}
                  <ChevronDown size={13} className={`transition-transform ${coursesOpen ? 'rotate-180' : ''}`} />
                </button>
                <div
                  className={`absolute top-full left-0 mt-1 w-56 glass-card py-2 shadow-2xl transition-all duration-200 ${
                    coursesOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
                  }`}
                  onMouseEnter={() => setCoursesOpen(true)}
                  onMouseLeave={() => setCoursesOpen(false)}
                >
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-brand-600/20 transition-colors"
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm text-slate-300 hover:text-white font-medium transition-colors rounded-md hover:bg-white/5"
              >
                {link.name}
              </Link>
            )
          )}
        </div>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/contact" className="btn-outline text-sm py-2 px-5">Free Demo</Link>
          <Link href="/courses" className="btn-primary text-sm py-2 px-5">Enroll Now</Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white p-2 rounded-md hover:bg-white/10"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-dark-800/98 backdrop-blur-xl border-t border-white/5">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <div key={link.name}>
                <Link
                  href={link.href}
                  className="block px-4 py-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors font-medium"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.name}
                </Link>
                {link.children && (
                  <div className="pl-4 space-y-1 mt-1">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 grid grid-cols-2 gap-3">
              <Link href="/contact" className="btn-outline text-sm text-center justify-center" onClick={() => setMobileOpen(false)}>Free Demo</Link>
              <Link href="/courses" className="btn-primary text-sm text-center justify-center" onClick={() => setMobileOpen(false)}>Enroll Now</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
