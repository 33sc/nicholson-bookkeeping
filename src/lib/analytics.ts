/**
 * Privacy-conscious analytics hooks.
 * ------------------------------------------------------------------
 * Key actions call `track()`. Nothing is sent anywhere unless analytics
 * are enabled in src/config/site.ts AND (if required) consent is given.
 *
 * Rules:
 *  - Never pass names, emails, phone numbers, messages or free text.
 *  - Only short, non-personal labels (e.g. service slugs, CTA locations).
 *
 * To connect a provider later (e.g. a cookieless tool such as Plausible
 * or Fathom), set `window.nbsAnalyticsProvider = (name, props) => …` in a
 * script added to index.html, then set `analytics.enabled = true`.
 */
import { analytics } from '@/config/site'

export type AnalyticsEvent =
  | 'cta_click'
  | 'phone_click'
  | 'email_click'
  | 'service_enquiry_click'
  | 'finder_start'
  | 'finder_complete'
  | 'form_start'
  | 'form_success'
  | 'form_error'

type Props = Record<string, string | number | boolean>

declare global {
  interface Window {
    nbsAnalyticsProvider?: (name: AnalyticsEvent, props: Props) => void
  }
}

const CONSENT_KEY = 'nbs:analytics-consent'
const SAFE_VALUE = /^[\w\s\-/.,:&']{0,80}$/

function sanitise(props: Props = {}): Props {
  const out: Props = {}
  for (const [k, v] of Object.entries(props)) {
    if (typeof v === 'string') {
      if (SAFE_VALUE.test(v) && !v.includes('@')) out[k] = v
    } else out[k] = v
  }
  return out
}

export function hasConsent(): boolean {
  try {
    return localStorage.getItem(CONSENT_KEY) === 'granted'
  } catch {
    return false
  }
}

export function setConsent(granted: boolean) {
  try {
    localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied')
  } catch {
    /* storage unavailable */
  }
}

export function track(name: AnalyticsEvent, props?: Props) {
  if (typeof window === 'undefined') return
  const clean = sanitise({ ...props, path: window.location.pathname })
  window.dispatchEvent(new CustomEvent('nbs:analytics', { detail: { name, props: clean } }))
  if (!analytics.enabled) return
  if (analytics.requiresConsent && !hasConsent()) return
  window.nbsAnalyticsProvider?.(name, clean)
}

/** Delegated listener for phone/email links and elements with data-track. */
export function initAnalytics() {
  document.addEventListener(
    'click',
    (e) => {
      const el = (e.target as Element | null)?.closest?.('a, button')
      if (!el) return
      const location = el.closest('[data-track-location]')?.getAttribute('data-track-location') ?? 'page'
      const href = el.getAttribute('href') ?? ''
      if (href.startsWith('tel:')) track('phone_click', { location })
      else if (href.startsWith('mailto:')) track('email_click', { location })
      const custom = el.getAttribute('data-track') as AnalyticsEvent | null
      if (custom) track(custom, { location, label: el.getAttribute('data-track-label') ?? '' })
    },
    { capture: true },
  )
}
