import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, X } from 'lucide-react'
import { analyticsDashboardUrl } from './analytics'
import type { RoofingMaterial } from './config/materials'
import { site } from './config/site'

function MaterialNotFound() {
  return (
    <main className="material-not-found">
      <p className="eyebrow eyebrow-blue">FIBRE TECH ROOFING</p>
      <h1>Roofing system not found.</h1>
      <a className="button" href="/#services">View roofing services <ArrowRight size={17} /></a>
    </main>
  )
}

export default function MaterialPage({ material }: { material?: RoofingMaterial }) {
  if (!material) return <MaterialNotFound />

  const quoteHref = `/quote.html?service=${encodeURIComponent(material.title)}`

  return (
    <div className="site-shell">
      <header className="site-header material-header">
        <div className="header-inner">
          <a className="brand" href="/" aria-label="Fibre Tech Roofing home">
            <img className="brand-image" src="/ftr-logo.png" alt={`${site.name} logo`} />
          </a>
          <nav className="material-nav" aria-label="Material page navigation">
            <a href="/#services">Roofing systems</a>
            <a href={quoteHref}>Contact</a>
          </nav>
          <a className="button button-small header-quote" href={quoteHref}>
            Get a Quote <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      <main className="material-page">
        <section className="material-hero">
          <div className="page-width">
            <a className="material-back" href="/#services"><ArrowLeft size={15} /> All roofing services</a>
            <div className="material-hero-grid">
              <motion.div
                className="material-hero-copy"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
              >
                <p className="eyebrow eyebrow-blue">{material.eyebrow}</p>
                <h1>{material.headline}<br /><span>{material.highlight}</span></h1>
                <p className="body-copy">{material.intro}</p>
                <div className="material-actions">
                  <a className="button" href={quoteHref}>Ask about this system <ArrowRight size={17} /></a>
                  <a className="text-link" href={quoteHref}>Get a free quote <ArrowUpRight size={15} /></a>
                </div>
              </motion.div>

              <motion.figure
                className="material-photo"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
              >
                <img src={material.photo.src} alt={material.photo.alt} />
                <figcaption>
                  Photo by{' '}
                  <a href={material.photo.sourceUrl} target="_blank" rel="noopener noreferrer">
                    {material.photo.author}
                  </a>
                  {', resized · '}
                  <a href={material.photo.licenseUrl} target="_blank" rel="noopener noreferrer">
                    {material.photo.license}
                  </a>
                </figcaption>
              </motion.figure>
            </div>
          </div>
        </section>

        <section className="material-details section-pad">
          <div className="page-width">
            <div className="section-heading material-section-heading">
              <div>
                <p className="eyebrow eyebrow-blue">UNDERSTAND THE SYSTEM</p>
                <h2>Is it right for <span>your roof?</span></h2>
              </div>
              <p className="heading-note">The best material depends on your roof’s condition, design and budget.</p>
            </div>

            <div className="material-info-grid">
              <article className="material-info-card">
                <span className="material-info-number">01 / WHAT IT IS</span>
                <h3>{material.title}</h3>
                <p>{material.whatItIs}</p>
              </article>
              <article className="material-info-card">
                <span className="material-info-number">02 / WHERE IT MAY FIT</span>
                <h3>Could it suit your project?</h3>
                <p>{material.whereItMayFit}</p>
              </article>
            </div>

            <div className="material-points-grid">
              <div className="material-points">
                <h3>Why consider it?</h3>
                <ul>
                  {material.reasonsToConsider.map((reason) => (
                    <li key={reason}><Check size={16} />{reason}</li>
                  ))}
                </ul>
              </div>
              <div className="material-points material-points-muted">
                <h3>Things to consider</h3>
                <ul>
                  {material.considerations.map((consideration) => (
                    <li key={consideration}><X size={15} />{consideration}</li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="material-disclaimer">
              This is a general guide, not a recommendation for a specific property. We can discuss the options after learning about your roof.
            </p>
          </div>
        </section>

        <section className="material-cta-section">
          <div className="page-width material-cta">
            <div>
              <p className="eyebrow eyebrow-blue">LET’S FIND THE RIGHT OPTION</p>
              <h2>Not sure which system <span>to choose?</span></h2>
              <p>Tell us about your roof and we’ll talk through the options with you.</p>
            </div>
            <a className="button" href={quoteHref}>Request a free quote <ArrowRight size={17} /></a>
          </div>
        </section>
      </main>

      <footer className="quote-footer">
        <div className="page-width quote-footer-inner">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <a href={`mailto:${site.email}`}>{site.email} <ArrowUpRight size={14} /></a>
          <a href={analyticsDashboardUrl} target="_blank" rel="noopener noreferrer">Admin panel <ArrowUpRight size={14} /></a>
        </div>
      </footer>
    </div>
  )
}
