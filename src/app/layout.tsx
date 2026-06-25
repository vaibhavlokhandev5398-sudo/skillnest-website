import type { Metadata } from 'next'
import '../styles/globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'

export const metadata: Metadata = {
  metadataBase: new URL('https://skillnesttech.com'),
  title: { default: 'SkillNest Tech Solutions | Best IT Training Institute in Pune', template: '%s | SkillNest Tech Solutions' },
  description: 'SkillNest Tech Solutions offers job-oriented IT training in Pune — DevOps, Data Analytics, Data Science, Full Stack Development & Cloud Computing with placement assistance.',
  keywords: ['IT Training Institute Pune', 'DevOps Training in Pune', 'Data Analytics Course Pune', 'Data Science Institute Pune', 'Full Stack Development Course Pune', 'Cloud Computing Course Pune', 'Job Oriented Courses Pune'],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'SkillNest Tech Solutions',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'SkillNest Tech Solutions' }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'EducationalOrganization',
              name: 'SkillNest Tech Solutions',
              url: 'https://skillnesttech.com',
              email: 'skillnestinfo98@gmail.com',
              telephone: '+917058540625',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '4th Floor, PMT Bus Stop, Office No 29, B-Wing, near Karve Nagar',
                addressLocality: 'Pune',
                addressRegion: 'Maharashtra',
                postalCode: '411052',
                addressCountry: 'IN',
              },
              sameAs: [
                'https://www.linkedin.com/company/skillnest-tech-solutions',
                'https://www.instagram.com/skillnesttech',
              ],
              description: 'Job-oriented IT training institute in Pune offering courses in DevOps, Data Analytics, Data Science, Full Stack Development and Cloud Computing.',
            }),
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
