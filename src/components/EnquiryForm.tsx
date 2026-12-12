import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { trackQuoteSubmission } from '../analytics'
import { services } from '../config/services'
import { site } from '../config/site'

type EnquiryStatus = 'idle' | 'sending' | 'success' | 'error' | 'unconfigured'

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' as const } },
}

export function EnquiryForm() {
  const [status, setStatus] = useState<EnquiryStatus>('idle')
  const requestedService = new URLSearchParams(window.location.search).get('service')
  const initialService = services.find(({ title }) => title === requestedService)?.title ?? ''

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget

    if (!site.formspreeEndpoint) {
      setStatus('unconfigured')
      return
    }

    setStatus('sending')
    const formData = new FormData(form)
    const selectedService = formData.get('service')

    let response: Response
    try {
      response = await fetch(site.formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })
    } catch (error) {
      console.error('Unable to reach Formspree.', error)
      setStatus('error')
      return
    }

    if (!response.ok) {
      console.error(`Formspree rejected the enquiry (HTTP ${response.status}).`)
      setStatus('error')
      return
    }

    if (typeof selectedService === 'string') trackQuoteSubmission(selectedService)
    form.reset()
    setStatus('success')
  }

  return (
    <motion.form
      id="quote-form"
      className="enquiry-form"
      onSubmit={submitEnquiry}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={reveal}
    >
      <div className="form-heading">
        <span>01 / ENQUIRY</span>
        <p>Request a free quote</p>
      </div>
      <div className="form-row">
        <label>Name<input name="name" type="text" placeholder="Your name" autoComplete="name" required /></label>
        <label>Phone<input name="phone" type="tel" placeholder="Your phone number" autoComplete="tel" required /></label>
      </div>
      <label>Email address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label>
      <input type="hidden" name="_subject" value="Website enquiry - Fibre Tech Roofing" />
      <label>Service required
        <span className="select-wrap">
          <select name="service" defaultValue={initialService} required>
            <option value="" disabled>Select a service</option>
            {services.map(({ title }) => <option key={title} value={title}>{title}</option>)}
            <option value="Not sure yet">Not sure yet</option>
          </select>
          <ChevronDown size={16} />
        </span>
      </label>
      <label>How can we help?<textarea name="message" rows={3} placeholder="A few details about your project..." required /></label>
      <button className="button form-submit" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : 'Send your enquiry'} <ArrowRight size={17} />
      </button>
      {status !== 'idle' && (
        <p className={`form-status form-status-${status}`} role="status" aria-live="polite">
          {status === 'sending' && 'Sending your enquiry...'}
          {status === 'success' && 'Thanks, your enquiry has been sent. We’ll be in touch.'}
          {status === 'unconfigured' && (
            <>Online enquiries are being set up. Please email us at <a href={`mailto:${site.email}`}>{site.email}</a>.</>
          )}
          {status === 'error' && (
            <>We couldn’t send your enquiry just now. Please email us at <a href={`mailto:${site.email}`}>{site.email}</a>.</>
          )}
        </p>
      )}
      <p className="form-note">
        {site.formspreeEndpoint
          ? 'Your enquiry is sent via Formspree to the FTR team.'
          : <>Online form setup is pending. Email us at <a href={`mailto:${site.email}`}>{site.email}</a> in the meantime.</>}
      </p>
    </motion.form>
  )
}
