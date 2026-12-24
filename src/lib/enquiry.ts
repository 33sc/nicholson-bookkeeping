/**
 * ENQUIRY CONTEXT
 * ------------------------------------------------------------------
 * Everything here lives in sessionStorage only: it never leaves the
 * visitor's browser until they press "Send", and it is cleared when the
 * tab closes or the enquiry is sent. Nothing personal goes in the URL.
 *
 * Two separate pieces of state:
 *
 * 1. FINDER HANDOFF (`nbs:finder`)
 *    Written only when the visitor finishes the support finder and chooses
 *    "Bring my answers". The finder then links to /contact/?from=finder,
 *    a flag with no answers in it. Only that intentional journey attaches
 *    the answers to the form. Starting the finder again, removing the
 *    answers in the form, or sending the enquiry clears it.
 *
 * 2. ENQUIRY DRAFT (`nbs:draft`)
 *    What the visitor has typed or chosen in the form, so a half-written
 *    message survives normal navigation. A service enquiry link
 *    (/contact/?service=vat-returns) always resets the chosen services to
 *    that service and detaches any finder answers, but keeps the message.
 */
import { isServiceSlug, type ServiceSlug } from '@/content/services'

const FINDER_KEY = 'nbs:finder'
const DRAFT_KEY = 'nbs:draft'
/** Legacy key from the first preview build; removed on sight. */
const LEGACY_SERVICE_KEY = 'nbs:service'

export const SERVICE_EVENT = 'nbs:service-selected'
export const ENQUIRY_ANCHOR = 'enquiry'
/** `?from=finder` marks the deliberate finder-to-contact journey. */
export const FROM_PARAM = 'from'
export const FROM_FINDER = 'finder'
/** Form value for "Not sure yet / general question". */
export const GENERAL = 'general'

function store(): Storage | null {
  try {
    return window.sessionStorage
  } catch {
    return null
  }
}

function read<T>(key: string): T | null {
  try {
    const raw = store()?.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

function write(key: string, value: unknown) {
  try {
    store()?.setItem(key, JSON.stringify(value))
  } catch {
    /* storage full or blocked: the form still works, it just won't remember */
  }
}

export function enquiryHref(service?: ServiceSlug | null, opts: { fromFinder?: boolean } = {}) {
  const q = opts.fromFinder ? `?${FROM_PARAM}=${FROM_FINDER}` : service ? `?service=${service}` : ''
  return `/contact/${q}#${ENQUIRY_ANCHOR}`
}

/* ---------------------------------------------------------------- Finder */

export interface FinderAnswers {
  describe: string
  help: string[]
  current: string
  timing: string
  recommended: ServiceSlug[]
  /** First-person summary, editable in the form before sending */
  summary: string
}

export function saveFinderAnswers(a: FinderAnswers) {
  write(FINDER_KEY, a)
}

export function loadFinderAnswers(): FinderAnswers | null {
  const a = read<FinderAnswers>(FINDER_KEY)
  if (!a || typeof a.summary !== 'string' || !Array.isArray(a.recommended)) return null
  return { ...a, recommended: a.recommended.filter(isServiceSlug) }
}

/** Keep the visitor's own edits to the summary, so "Add my answers" later brings back their version. */
export function updateFinderSummary(summary: string) {
  const a = loadFinderAnswers()
  if (a && summary.trim()) saveFinderAnswers({ ...a, summary })
}

/** Forget finder answers everywhere: the handoff and any copy in the draft. */
export function clearFinderAnswers() {
  store()?.removeItem(FINDER_KEY)
  const d = loadDraft()
  if (d && (d.finderAttached || d.finderText)) saveDraft({ ...d, finderAttached: false, finderText: '' })
}

/* ----------------------------------------------------------------- Draft */

export interface EnquiryDraft {
  name: string
  email: string
  phone: string
  message: string
  /** Service slugs and/or GENERAL */
  services: string[]
  finderAttached: boolean
  finderText: string
}

export const emptyDraft: EnquiryDraft = {
  name: '',
  email: '',
  phone: '',
  message: '',
  services: [],
  finderAttached: false,
  finderText: '',
}

export function loadDraft(): EnquiryDraft | null {
  const d = read<Partial<EnquiryDraft>>(DRAFT_KEY)
  if (!d) return null
  return {
    ...emptyDraft,
    ...d,
    services: Array.isArray(d.services) ? d.services.filter((s) => s === GENERAL || isServiceSlug(s)) : [],
  }
}

export function saveDraft(d: EnquiryDraft) {
  write(DRAFT_KEY, d)
}

/** After a successful send: nothing from this enquiry is kept. */
export function clearEnquiryContext() {
  const s = store()
  s?.removeItem(FINDER_KEY)
  s?.removeItem(DRAFT_KEY)
  s?.removeItem(LEGACY_SERVICE_KEY)
}

/**
 * Work out the form's starting state from the URL, the draft and the
 * finder handoff. Pure, so the rules are easy to read and test:
 *  - ?from=finder with saved answers → attach them, select every suggested service
 *  - ?service=x                      → select only x, never attach old answers
 *  - otherwise                       → carry on with the draft as it was
 * The visitor's own typing (name, email, phone, message) is always kept.
 */
export function initialEnquiry(opts: {
  search: string
  draft: EnquiryDraft | null
  finder: FinderAnswers | null
  defaultService?: ServiceSlug | null
}): EnquiryDraft {
  const params = new URLSearchParams(opts.search)
  const fromUrl = params.get('service')
  const base: EnquiryDraft = opts.draft ?? {
    ...emptyDraft,
    services: opts.defaultService ? [opts.defaultService] : [],
  }
  if (params.get(FROM_PARAM) === FROM_FINDER && opts.finder) {
    return {
      ...base,
      services: opts.finder.recommended.length ? [...opts.finder.recommended] : [GENERAL],
      finderAttached: true,
      finderText: opts.finder.summary,
    }
  }
  if (isServiceSlug(fromUrl)) return { ...base, services: [fromUrl], finderAttached: false, finderText: '' }
  if (!opts.finder) return { ...base, finderAttached: false, finderText: '' }
  return base
}
