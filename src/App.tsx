import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Menu,
  X,
} from 'lucide-react'
import { analyticsDashboardUrl } from './analytics'
import { EnquiryForm } from './components/EnquiryForm'
import { services } from './config/services'
import { site } from './config/site'

const navigation = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Services', '#services'],
  ['Our Work', '#work'],
  ['Contact', '/quote.html'],
]

const projects = [
  {
    category: 'ROOF REPAIRS',
    title: 'A careful repair, built to last',
    image:
      'https://images.unsplash.com/photo-1633759593085-1eaeb724fc88?auto=format&fit=crop&w=1200&q=85',
    className: 'project-featured',
  },
  {
    category: 'RESIDENTIAL ROOFING',
    title: 'A modern home, well protected',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
    className: '',
  },
  {
    category: 'COMMERCIAL',
    title: 'Built for the bigger picture',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85',
    className: '',
  },
]

const benefits = [
  'Quality workmanship, every time',
  'Free, no-obligation quotations',
  'Reliable service from start to finish',
  'Fair and competitive pricing',
]

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' as const } },
}

const staggerChildren = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.08 } },
}

const revealFromSide = {
  hidden: { opacity: 0, x: 18 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
}

function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <a className={`brand${inverse ? ' brand-inverse' : ''}`} href="/#home" aria-label="Fibre Tech Roofing home">
      <img className="brand-image" src="/ftr-logo.png" alt={`${site.name} logo`} />
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className={`main-nav${menuOpen ? ' nav-open' : ''}`} aria-label="Main navigation">
            {navigation.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a className="button button-small nav-quote" href="/quote.html" onClick={() => setMenuOpen(false)}>
              Get a Quote <ArrowUpRight size={15} />
            </a>
          </nav>
          <a className="button button-small header-quote" href="/quote.html">
            Get a Quote <ArrowUpRight size={15} />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-photo" aria-hidden="true" />
          <div className="hero-shade" />
          <div className="hero-content page-width">
            <motion.div initial="hidden" animate="visible" variants={staggerChildren}>
              <motion.p className="eyebrow" variants={reveal}><span /> FIBRE TECH ROOFING <span className="eyebrow-divider">/</span> BUILT TO PROTECT</motion.p>
              <motion.h1 variants={reveal}>SPECIALISTS<br />IN FLAT <span>ROOFING.</span></motion.h1>
              <motion.p className="hero-copy" variants={reveal}>
                Flat roof installs, repairs and replacements.<br className="desktop-break" />
                Clear advice and reliable work from start to finish.
              </motion.p>
              <motion.div className="hero-actions" variants={reveal}>
                <a className="button" href="/quote.html">Request a free quote <ArrowRight size={17} /></a>
                <a className="text-link" href="#services">Explore our services <ArrowDown size={16} /></a>
              </motion.div>
            </motion.div>
          </div>
          <div className="hero-bottom page-width">
            <span>{site.serviceArea}</span>
            <span className="hero-scroll"><span /> SCROLL TO EXPLORE</span>
          </div>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="page-width intro-grid">
            <motion.div className="intro-image-wrap" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal}>
              <img
                className="intro-image"
                src="https://images.unsplash.com/photo-1755168648692-ef8937b7e63e?auto=format&fit=crop&w=1100&q=85"
                alt="Roofer securing material during roof installation"
              />
              <div className="image-caption">
                <span>01 — OUR APPROACH</span>
                <span>Made to stand the test of time</span>
              </div>
              <div className="image-corner" />
            </motion.div>
            <motion.div className="intro-copy" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal}>
              <p className="eyebrow eyebrow-blue">A SPECIALIST ROOFING PARTNER</p>
              <h2>Flat roofing is<br />our <span>speciality.</span></h2>
              <p className="body-copy">
                We install, repair and replace flat roofs for homes and businesses.
              </p>
              <p className="body-copy">
                From traditional felt to EPDM rubber and GRP fibreglass, we explain the options and help you choose a system suited to your roof.
              </p>
              <a className="line-link" href="/quote.html">Ask us about your roof <ArrowRight size={16} /></a>
              <div className="intro-stat">
                <span className="stat-number">FTR<span>.</span></span>
                <span>Specialists in flat roofing<br />for homes and businesses</span>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="page-width contact-grid">
            <motion.div className="contact-intro" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <p className="eyebrow eyebrow-blue">LET’S TALK ROOFING</p>
              <h2>Get a <span>quote.</span></h2>
              <p className="body-copy">Share a few details about your roof and we’ll get back to you to arrange a free quote.</p>
              <div className="contact-details">
                <a href={`tel:${site.phone.replaceAll(' ', '')}`}><span>CALL US</span>{site.phone}<ArrowUpRight size={16} /></a>
                <a href={`mailto:${site.email}`}><span>EMAIL US</span>{site.email}<ArrowUpRight size={16} /></a>
              </div>
              <p className="contact-service-area">{site.serviceArea}</p>
            </motion.div>
            <EnquiryForm />
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="page-width">
            <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <div>
                <p className="eyebrow eyebrow-blue">WHAT WE DO</p>
                <h2>How we can <span>help.</span></h2>
              </div>
              <p className="heading-note">GRP fibreglass, traditional felt<br />and EPDM rubber roofing systems.</p>
            </motion.div>
            <div className="services-grid">
              {services.map(({ number, title, description, icon: Icon, href }, index) => (
                <motion.a
                  className="service-card"
                  href={href}
                  key={title}
                  aria-label={`${title}: ${description}`}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: index * 0.07 } } }}
                >
                  <div className="service-top"><span>{number}</span><Icon size={20} strokeWidth={1.6} /></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="service-card-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        <section className="promise-section section-pad">
          <div className="page-width promise-grid">
            <motion.div className="promise-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <p className="eyebrow eyebrow-blue">THE FTR DIFFERENCE</p>
              <h2>Why choose<br /><span>FTR?</span></h2>
              <p className="body-copy">Clear quotes, reliable service and quality work from the first visit to the finished roof.</p>
            </motion.div>
            <motion.div className="benefit-list" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={staggerChildren}>
              {benefits.map((benefit, index) => (
                <motion.div className="benefit-item" key={benefit} variants={revealFromSide}>
                  <span className="benefit-number">0{index + 1}</span>
                  <span className="benefit-check"><Check size={16} /></span>
                  <strong>{benefit}</strong>
                  <ArrowUpRight className="benefit-arrow" size={18} />
                </motion.div>
              ))}
              <div className="promise-note"><span /> NO-PRESSURE ADVICE. CLEAR, HONEST QUOTES.</div>
            </motion.div>
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="page-width">
            <motion.div className="section-heading work-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <div>
                <p className="eyebrow eyebrow-blue">A FEW RECENT PROJECTS</p>
                <h2>Recent <span>projects.</span></h2>
              </div>
              <a className="line-link" href="/quote.html">Discuss your project <ArrowRight size={16} /></a>
            </motion.div>
            <div className="projects-grid">
              {projects.map(({ category, title, image, className }, index) => (
                <motion.a
                  className={`project-card ${className}`}
                  href="/quote.html"
                  key={title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: index * 0.1 } } }}
                >
                  <img src={image} alt={title} loading="lazy" />
                  <span className="project-overlay" />
                  <span className="project-content">
                    <span className="project-category">{category}</span>
                    <span className="project-title">{title}</span>
                  </span>
                  <span className="project-arrow"><ArrowUpRight size={18} /></span>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

      </main>

      <footer className="site-footer">
        <div className="page-width">
          <div className="footer-main">
            <div className="footer-brand-block">
              <Brand inverse />
              <p>Specialists in flat roofing.<br />Built to protect what matters.</p>
            </div>
            <div className="footer-column">
              <span className="footer-label">EXPLORE</span>
              {navigation.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
            </div>
            <div className="footer-column">
              <span className="footer-label">OUR SERVICES</span>
              {services.map(({ title }) => <a href="#services" key={title}>{title}</a>)}
            </div>
            <div className="footer-contact">
              <span className="footer-label">GET IN TOUCH</span>
              <a href={`tel:${site.phone.replaceAll(' ', '')}`}>{site.phone}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a className="footer-cta" href="/quote.html">Request a quote <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
            <span>CRAFTED WITH CARE <span className="footer-dot">●</span> BUILT TO LAST</span>
            <a href={analyticsDashboardUrl} target="_blank" rel="noopener noreferrer">ADMIN PANEL ↗</a>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
