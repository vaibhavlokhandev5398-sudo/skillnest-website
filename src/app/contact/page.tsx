import type { Metadata } from 'next'
import { Mail, MapPin, Phone, Clock } from 'lucide-react'
import LeadForm from '@/components/ui/LeadForm'
import FAQSection from '@/components/ui/FAQSection'

export const metadata: Metadata = {
  title: 'Contact Us | SkillNest Tech Solutions — IT Training Institute Pune',
  description: 'Contact SkillNest Tech Solutions in Pune. Book a free demo class, speak to a counsellor or enquire about our IT training courses. Email: skillnestinfo98@gmail.com | Ph: +91 70585 40625',
}

const contactDetails = [
  { icon: Phone, label: 'Phone / WhatsApp', value: '+91 70585 40625', href: 'tel:+917058540625' },
  { icon: Mail, label: 'Email', value: 'skillnestinfo98@gmail.com', href: 'mailto:skillnestinfo98@gmail.com' },
  { icon: MapPin, label: 'Address', value: '4th Floor, PMT Bus Stop, Office No 29, B-Wing, near Karve Nagar, Pune, Maharashtra 411052', href: '#map' },
  { icon: Clock, label: 'Office Hours', value: 'Mon–Sat: 9:00 AM – 7:00 PM', href: null },
]

const faqs = [
  { q: 'How do I book a free demo class?', a: 'Fill in the enquiry form on this page, call us at +91 70585 40625, or WhatsApp us. We will confirm your demo slot within a few hours.' },
  { q: 'Can I visit the institute before enrolling?', a: 'Absolutely — we welcome walk-ins at our Karve Nagar office in Pune. You can meet the trainers, see the learning environment, and get all your questions answered in person.' },
  { q: 'Do you offer online classes?', a: 'Yes. We offer both online and classroom batches. Online sessions are conducted live via Zoom/Google Meet — not pre-recorded videos.' },
  { q: 'How quickly will you respond to my enquiry?', a: 'Our counselling team responds to all enquiries within 24 hours on business days. For urgent queries, call or WhatsApp us directly.' },
]

export default function ContactPage() {
  return (
    <>
      <section className="relative pt-28 pb-16 bg-hero-gradient grid-bg overflow-hidden">
        <div className="glow-dot w-[400px] h-[400px] bg-brand-600/12 top-0 right-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start relative">
          <div>
            <div className="section-label mb-4">Get In Touch</div>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-4 leading-tight">
              Talk to Our <span className="gradient-text">Career Counsellors</span>
            </h1>
            <p className="text-slate-400 text-base leading-relaxed mb-8">
              Whether you want to book a free demo, get course advice, or explore corporate training options — our team is happy to help. Reach out in any way that works best for you.
            </p>

            <div className="space-y-5 mb-8">
              {contactDetails.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-600/12 border border-brand-600/18 flex items-center justify-center text-brand-400 flex-shrink-0">
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5">{label}</div>
                    {href ? (
                      <a href={href} className="text-slate-300 hover:text-brand-400 text-sm font-medium transition-colors">{value}</a>
                    ) : (
                      <span className="text-slate-300 text-sm font-medium">{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp button */}
            <a
              href="https://wa.me/917058540625?text=Hi%20SkillNest!%20I%27d%20like%20to%20enquire%20about%20your%20courses."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-green-600/15 border border-green-600/25 text-green-400 font-semibold py-3 px-6 rounded-lg hover:bg-green-600/25 transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.122.549 4.116 1.515 5.854L.057 23.27a.75.75 0 0 0 .918.937l5.56-1.459A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.721 9.721 0 0 1-4.96-1.355l-.355-.211-3.685.967.984-3.596-.232-.37A9.72 9.72 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
              </svg>
              Chat with Us on WhatsApp
            </a>
          </div>

          <div><LeadForm title="Book a Free Demo Class" subtitle="Fill in your details and we'll call you back within 24 hours." /></div>
        </div>
      </section>

      {/* Google Maps Placeholder */}
      <section id="map" className="py-0">
        <div className="w-full h-72 bg-dark-800 border-y border-white/5 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="text-center relative z-10">
            <MapPin size={32} className="text-brand-400 mx-auto mb-3" />
            <p className="text-white font-display font-bold text-lg mb-1">SkillNest Tech Solutions</p>
            <p className="text-slate-400 text-sm mb-4">4th Floor, PMT Bus Stop, Office No 29, B-Wing, near Karve Nagar, Pune 411052</p>
            <a
              href="https://maps.google.com/?q=Karve+Nagar+Pune+Maharashtra+411052"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm py-2.5 px-6"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-section-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label">FAQ</div>
            <h2 className="font-display font-bold text-3xl text-white">Common <span className="gradient-text">Questions</span></h2>
          </div>
          <FAQSection items={faqs} />
        </div>
      </section>
    </>
  )
}
