type UmamiTracker = {
  track: (event: string, data?: Record<string, string>) => void
}

declare global {
  interface Window {
    umami?: UmamiTracker
  }
}

const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID?.trim()
const domains = import.meta.env.VITE_UMAMI_DOMAINS?.trim()
const pendingQuoteServices: string[] = []

export const analyticsDashboardUrl = 'https://cloud.umami.is'

if (websiteId) {
  const script = document.createElement('script')
  script.defer = true
  script.src = 'https://cloud.umami.is/script.js'
  script.dataset.websiteId = websiteId
  if (domains) script.dataset.domains = domains
  script.addEventListener('load', () => {
    while (pendingQuoteServices.length > 0) {
      const service = pendingQuoteServices.shift()
      if (service) window.umami?.track('quote_submitted', { service })
    }
  })
  document.head.appendChild(script)
}

export function trackQuoteSubmission(service: string) {
  if (window.umami) {
    window.umami.track('quote_submitted', { service })
    return
  }

  if (websiteId) pendingQuoteServices.push(service)
}
