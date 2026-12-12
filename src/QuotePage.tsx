import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { analyticsDashboardUrl } from './analytics'
import { EnquiryForm } from './components/EnquiryForm'
import { site } from './config/site'

const reasons = [
  'Free, no-obligation quotation',
  'Clear advice from flat roofing specialists',
  'Reliable service from first visit to finish',
]

export default function QuotePage() {
  return (
    <div className="site-shell">
      <header className="site-header quote-header">
        <div className="header-inner">
          <a className="brand" href="/#home" aria-label="Fibre Tech Roofing home">
            <img className="brand-image" src="/ftr-logo.png" alt={`${site.name} logo`} />
          </a>
          <a className="button button-small quote-home-link" href="/">
            <ArrowLeft size={15} /> Back to home
          </a>
        </div>
      </header>

      <main className="quote-page">
        <div className="page-width quote-grid">
          <motion.div
            className="quote-intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <p className="eyebrow eyebrow-blue">A FREE, NO-OBLIGATION QUOTE</p>
            <h1>Tell us about your <span>roof.</span></h1>
            <p className="body-copy">
              Share a few details and our team will be in touch to understand your project and arrange a quote.
            </p>
            <ul className="quote-reasons">
              {reasons.map((reason) => (
                <li key={reason}><Check size={17} />{reason}</li>
              ))}
            </ul>
            <div className="contact-details quote-contact-details">
              <a href={`tel:${site.phone.replaceAll(' ', '')}`}>
                <span>CALL US</span>{site.phone}<ArrowUpRight size={16} />
              </a>
              <a href={`mailto:${site.email}`}>
                <span>EMAIL US</span>{site.email}<ArrowUpRight size={16} />
              </a>
            </div>
            <p className="contact-service-area">{site.serviceArea}</p>
          </motion.div>

          <EnquiryForm />
        </div>
      </main>

      <footer className="quote-footer">
        <div className="page-width quote-footer-inner">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <a href="/">Fibre Tech Roofing <ArrowUpRight size={14} /></a>
          <a href={analyticsDashboardUrl} target="_blank" rel="noopener noreferrer">Admin panel <ArrowUpRight size={14} /></a>
        </div>
      </footer>
    </div>
  )
}
