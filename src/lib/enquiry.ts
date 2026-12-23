/**
 * Enquiry context that travels with the visitor between pages:
 *  - the service they asked about (pre-selects the contact form)
 *  - optional support finder answers they chose to bring along
 * Stored in sessionStorage only (cleared when the tab closes). Nothing is
 * transmitted until the visitor submits the contact form.
 */
import { isServiceSlug, type ServiceSlug } from '@/content/services'

const SERVICE_KEY = 'nbs:service'
const FINDER_KEY = 'nbs:finder'
export const SERVICE_EVENT = 'nbs:service-selected'
export const ENQUIRY_ANCHOR = 'enquiry'

function store(): Storage | null {
  try {
    return window.sessionStorage
  } catch {
    return null
  }
}

export function rememberService(slug: ServiceSlug | null) {
  const s = store()
  if (!s) return
  if (slug) s.setItem(SERVICE_KEY, slug)
  else s.removeItem(SERVICE_KEY)
}

export function rememberedService(): ServiceSlug | null {
  const v = store()?.getItem(SERVICE_KEY)
  return isServiceSlug(v) ? v : null
}

export function enquiryHref(service?: ServiceSlug | null) {
  return `/contact/${service ? `?service=${service}` : ''}#${ENQUIRY_ANCHOR}`
}

export interface FinderAnswers {
  describe: string
  help: string[]
  current: string
  timing: string
  recommended: ServiceSlug[]
  /** Plain-text summary included in the enquiry if the visitor chooses */
  summary: string
}

export function saveFinderAnswers(a: FinderAnswers) {
  store()?.setItem(FINDER_KEY, JSON.stringify(a))
}

export function loadFinderAnswers(): FinderAnswers | null {
  try {
    const raw = store()?.getItem(FINDER_KEY)
    return raw ? (JSON.parse(raw) as FinderAnswers) : null
  } catch {
    return null
  }
}

export function clearFinderAnswers() {
  store()?.removeItem(FINDER_KEY)
}
