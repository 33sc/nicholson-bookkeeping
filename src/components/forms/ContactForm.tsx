import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { EmailText } from '@/components/ui/EmailText'
import { formBackend, site } from '@/config/site'
import { services, serviceBySlug, GENERAL_ENQUIRY, isServiceSlug, type ServiceSlug } from '@/content/services'
import {
  ENQUIRY_ANCHOR,
  FROM_PARAM,
  GENERAL,
  SERVICE_EVENT,
  attachFinder as attachFinderTo,
  clearEnquiryContext,
  clearFinderAnswers,
  detachFinder,
  emptyDraft,
  initialEnquiry,
  loadDraft,
  loadFinderAnswers,
  updateFinderSummary,
  saveDraft,
  type EnquiryDraft,
} from '@/lib/enquiry'
import { track } from '@/lib/analytics'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'

type Field = 'name' | 'email' | 'phone' | 'services' | 'message'
type Errors = Partial<Record<Field, string>>
type Status = 'idle' | 'submitting' | 'success' | 'error'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+()\d\s-]{7,20}$/
/** Submissions faster than this (from first render) are treated as automated. */
const MIN_FILL_MS = 2500
/** A support finder summary this long already tells Jackie enough. */
const COMPLETE_SUMMARY = 40

const choices: { value: string; label: string }[] = [
  ...services.map((s) => ({ value: s.slug, label: s.formLabel })),
  { value: GENERAL, label: GENERAL_ENQUIRY },
]
const labelFor = (v: string) => (isServiceSlug(v) ? serviceBySlug[v].formLabel : GENERAL_ENQUIRY)
const order = (v: string) => choices.findIndex((c) => c.value === v)
const quoteList = (vals: string[]) => {
  const q = [...vals].sort((a, b) => order(a) - order(b)).map((v) => `“${labelFor(v)}”`)
  return q.length < 2 ? (q[0] ?? '') : `${q.slice(0, -1).join(', ')} and ${q[q.length - 1]}`
}

function summaryIsComplete(d: EnquiryDraft) {
  return d.finderAttached && d.finderText.trim().length >= COMPLETE_SUMMARY
}

function validate(d: EnquiryDraft): Errors {
  const e: Errors = {}
  if (!d.name.trim()) e.name = 'Please enter your name.'
  if (!d.email.trim()) e.email = 'Please enter your email address so I can reply.'
  else if (!EMAIL_RE.test(d.email.trim())) e.email = 'Please check your email address, for example name@example.co.uk.'
  if (d.phone.trim() && !PHONE_RE.test(d.phone.trim())) e.phone = 'Please check your phone number, or leave it blank.'
  if (d.services.length === 0) e.services = 'Please choose what you’d like help with, or “Not sure yet”.'
  if (!summaryIsComplete(d)) {
    if (!d.message.trim()) e.message = 'Please add a short message about what you need.'
    else if (d.message.trim().length < 10) e.message = 'Could you tell me a little more? A sentence or two is plenty.'
  }
  return e
}

const fieldOrder: Field[] = ['name', 'email', 'phone', 'services', 'message']

export function ContactForm({ defaultService = null }: { defaultService?: ServiceSlug | null }) {
  const uid = useId().replace(/:/g, '')
  const formRef = useRef<HTMLFormElement>(null)
  const summaryRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLHeadingElement>(null)
  const finderRef = useRef<HTMLTextAreaElement>(null)
  const startedAt = useRef<number>(0)
  const submitting = useRef(false)
  const startedTracking = useRef(false)
  const ready = useRef(false)

  const [values, setValues] = useState<EnquiryDraft>({
    ...emptyDraft,
    services: defaultService ? [defaultService] : [],
  })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [showSummary, setShowSummary] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  /** Finder answers saved earlier in this tab: offered, never attached silently. */
  const [finderSaved, setFinderSaved] = useState<string | null>(null)
  const [sentName, setSentName] = useState('')
  /** Says what changed when finder answers are removed */
  const [finderNotice, setFinderNotice] = useState('')

  const id = (f: string) => `${uid}-${f}`

  // Starting state: URL flag or service, the saved draft, and any finder handoff.
  useEffect(() => {
    startedAt.current = Date.now()
    // Native validation stays on without JavaScript; with it, our messages take over.
    if (formRef.current) formRef.current.noValidate = true
    const finder = loadFinderAnswers()
    const draft = loadDraft()
    const start = initialEnquiry({ search: window.location.search, draft, finder, defaultService })
    // sessionStorage and the URL only exist in the browser, so this has to run
    // after hydration; reading them during render would break the SSR markup.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValues(start)
    setFinderSaved(finder?.summary ?? null)
    // Nothing is stored just for visiting a page: only once an enquiry has been started
    // (a deliberate service or finder link, or a draft the visitor already began).
    const url = new URL(window.location.href)
    if (draft || url.searchParams.has(FROM_PARAM) || url.searchParams.has('service')) saveDraft(start)
    ready.current = true
    // The flags have done their job: drop them so Back or a reload can't re-apply them.
    if (url.searchParams.has(FROM_PARAM) || url.searchParams.has('service')) {
      url.searchParams.delete(FROM_PARAM)
      url.searchParams.delete('service')
      window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash)
    }
    // An "Ask about…" link on the same page: that service only, earlier answers detached.
    const onSelect = (e: Event) => {
      const slug = (e as CustomEvent<string | null>).detail
      if (!isServiceSlug(slug)) return
      setValues((v) => {
        const next = { ...v, services: [slug], finderServices: [], finderAttached: false }
        saveDraft(next)
        return next
      })
      setErrors((er) => ({ ...er, services: undefined }))
    }
    window.addEventListener(SERVICE_EVENT, onSelect)
    return () => window.removeEventListener(SERVICE_EVENT, onSelect)
  }, [defaultService])

  function commit(next: EnquiryDraft, field?: Field) {
    if (!startedTracking.current) {
      startedTracking.current = true
      track('form_start')
    }
    setValues(next)
    if (ready.current) saveDraft(next)
    const found = validate(next)
    setErrors((prev) => {
      const out = { ...prev }
      if (field && (touched[field] || showSummary)) out[field] = found[field]
      // Attaching or removing a complete summary changes whether the message is needed.
      if (touched.message || showSummary) out.message = found.message
      return out
    })
  }

  function update(field: 'name' | 'email' | 'phone' | 'message', value: string) {
    commit({ ...values, [field]: value }, field)
  }

  function toggleService(value: string) {
    const cur = values.services
    let next: string[]
    if (value === GENERAL) next = cur.includes(GENERAL) ? [] : [GENERAL]
    else {
      const without = cur.filter((s) => s !== GENERAL)
      next = without.includes(value) ? without.filter((s) => s !== value) : [...without, value]
    }
    next.sort((a, b) => order(a) - order(b))
    setTouched((t) => ({ ...t, services: true }))
    setFinderNotice('')
    // Once the visitor changes a tick themselves, it's theirs: removing the answers won't touch it.
    const finderServices = values.finderServices.filter((s) => s !== value && next.includes(s))
    commit({ ...values, services: next, finderServices }, 'services')
  }

  function blur(field: Field) {
    setTouched((t) => ({ ...t, [field]: true }))
    const e = validate(values)
    const filled = field === 'services' ? values.services.length > 0 : Boolean(values[field])
    setErrors((prev) => ({ ...prev, [field]: filled ? e[field] : prev[field] }))
  }

  function attachFinder() {
    const saved = loadFinderAnswers()
    if (!finderSaved || !saved) return
    setFinderNotice('')
    commit(attachFinderTo(values, { ...saved, summary: finderSaved }), 'services')
    requestAnimationFrame(() => finderRef.current?.focus())
  }

  function removeFinder() {
    const removed = values.finderServices.filter((s) => values.services.includes(s))
    const next = detachFinder(values)
    clearFinderAnswers()
    setFinderSaved(null)
    setFinderNotice(
      `Your support finder answers have been removed${
        removed.length ? `, and so ${removed.length === 1 ? 'has' : 'have'} ${quoteList(removed)}, which they ticked` : ''
      }.${
        removed.length
          ? next.services.length
            ? ' Anything you ticked yourself is still selected.'
            : ' Please choose what you’d like help with above.'
          : ''
      }`,
    )
    commit(next, 'services')
    requestAnimationFrame(() => document.getElementById(id('services'))?.focus())
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (submitting.current) return

    const found = validate(values)
    setErrors(found)
    setTouched({ name: true, email: true, phone: true, services: true, message: true })
    if (Object.keys(found).length) {
      setShowSummary(true)
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    setShowSummary(false)

    const form = e.currentTarget
    const honey = (form.elements.namedItem('_honey') as HTMLInputElement | null)?.value
    const tooFast = Date.now() - startedAt.current < MIN_FILL_MS
    if (honey || tooFast) {
      // Quietly treat as sent; nothing is transmitted for likely spam.
      setSentName(values.name.trim().split(/\s+/)[0])
      setStatus('success')
      return
    }

    submitting.current = true
    setStatus('submitting')
    const serviceLabels = [...values.services].sort((a, b) => order(a) - order(b)).map(labelFor)
    const finderText = values.finderAttached ? values.finderText.trim() : ''
    const subjectServices =
      serviceLabels.length > 2 ? `${serviceLabels.slice(0, 2).join(', ')} and more` : serviceLabels.join(' and ')

    try {
      const res = await fetch(formBackend.ajaxEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `New website enquiry: ${subjectServices}`,
          _template: 'table',
          _captcha: 'false',
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim() || 'Not provided',
          services: serviceLabels.join(', '),
          message: values.message.trim() || 'No extra message. Please see the support finder answers.',
          ...(finderText ? { support_finder_answers: finderText } : {}),
        }),
      })
      let ok = res.ok
      try {
        const data = await res.json()
        // FormSubmit can reply 200 with success "false" (e.g. form not yet activated)
        ok = ok && (data?.success === true || data?.success === 'true')
      } catch {
        ok = false
      }
      if (!ok) throw new Error('Submission not accepted')
      setSentName(values.name.trim().split(/\s+/)[0])
      setStatus('success')
      clearEnquiryContext()
      track('form_success', { services: values.services.join(',') || 'none', finder: finderText ? 'yes' : 'no' })
      requestAnimationFrame(() => successRef.current?.focus())
    } catch {
      setStatus('error')
      track('form_error')
    } finally {
      submitting.current = false
    }
  }

  const describedBy = (f: Field, hint?: boolean) =>
    [hint ? id(`${f}-hint`) : '', errors[f] ? id(`${f}-error`) : ''].filter(Boolean).join(' ') || undefined
  const errorList = fieldOrder.filter((f) => errors[f])
  const messageOptional = summaryIsComplete(values)

  if (status === 'success') {
    return (
      <div id={ENQUIRY_ANCHOR} className="scroll-mt-[calc(var(--header-h)+1.5rem)]" role="status">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-mint text-teal-700">
          <Icon name="check" size={28} />
        </div>
        <h3 ref={successRef} tabIndex={-1} className="mt-6 text-h3 focus:outline-none">
          Thank you{sentName ? `, ${sentName}` : ''}. Your message is on its way.
        </h3>
        <p className="mt-4 max-w-[34rem] text-slate">
          I’ll read it personally and get back to you using the details you’ve given.
          {site.responseExpectation ? ` ${site.responseExpectation}` : ''} When we speak, we’ll talk through where
          things stand and I’ll explain what I’d suggest before anything starts. If anything is urgent in the
          meantime, you’re welcome to call me on{' '}
          <a href={site.phone.href} className="link whitespace-nowrap tabular-nums">
            {site.phone.display}
          </a>
          .
        </p>
        <a href="/" className="arrow-link mt-8">
          Back to the homepage <Icon name="arrow" size={16} />
        </a>
      </div>
    )
  }

  return (
    <form
      id={ENQUIRY_ANCHOR}
      ref={formRef}
      action={formBackend.htmlEndpoint}
      method="POST"
      onSubmit={onSubmit}
      aria-label="Send Jackie a message"
      className="scroll-mt-[calc(var(--header-h)+1.5rem)]"
      data-track-location="contact-form"
    >
      {/* Fallback settings for the no-JavaScript submission */}
      <input type="hidden" name="_subject" value="New website enquiry" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />

      {showSummary && errorList.length ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-8 rounded-sm border border-danger/30 bg-danger-soft p-5 text-[0.96875rem] text-navy focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-danger"
        >
          <p className="flex items-center gap-2 font-semibold text-danger">
            <Icon name="alert" size={18} /> Please check {errorList.length === 1 ? 'one thing' : `${errorList.length} things`} before sending:
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-6">
            {errorList.map((f) => (
              <li key={f}>
                <a
                  href={`#${id(f)}`}
                  className="link"
                  onClick={(ev) => {
                    ev.preventDefault()
                    document.getElementById(id(f))?.focus()
                  }}
                >
                  {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={id('name')} className="field-label">
            Name
          </label>
          <input
            id={id('name')}
            name="name"
            type="text"
            autoComplete="name"
            required
            className="field"
            value={values.name}
            onChange={(e) => update('name', e.target.value)}
            onBlur={() => blur('name')}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy('name')}
          />
          <FieldError id={id('name-error')} msg={errors.name} />
        </div>
        <div>
          <label htmlFor={id('email')} className="field-label">
            Email
          </label>
          <input
            id={id('email')}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            className="field"
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
            onBlur={() => blur('email')}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy('email')}
          />
          <FieldError id={id('email-error')} msg={errors.email} />
        </div>
        <div>
          <label htmlFor={id('phone')} className="field-label">
            Telephone <span className="font-normal text-slate">(optional)</span>
          </label>
          <input
            id={id('phone')}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            className="field"
            value={values.phone}
            onChange={(e) => update('phone', e.target.value)}
            onBlur={() => blur('phone')}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy('phone')}
          />
          <FieldError id={id('phone-error')} msg={errors.phone} />
        </div>

        <fieldset className="sm:col-span-2" aria-describedby={describedBy('services', true)}>
          <legend className="field-label">What would you like help with?</legend>
          <p id={id('services-hint')} className="field-hint">
            Choose any that apply. We’ll confirm exactly what you need when we talk.
          </p>
          <div className="grid gap-2 sm:grid-cols-2" data-invalid={errors.services ? 'true' : undefined}>
            {choices.map((c, i) => (
              <label key={c.value} className={cn('choice', c.value === GENERAL && 'sm:col-span-2')}>
                <input
                  id={i === 0 ? id('services') : undefined}
                  type="checkbox"
                  name={`help_${c.value}`}
                  value={c.label}
                  checked={values.services.includes(c.value)}
                  onChange={() => toggleService(c.value)}
                  onBlur={() => blur('services')}
                  aria-invalid={errors.services ? true : undefined}
                />
                <span>{c.label}</span>
              </label>
            ))}
          </div>
          <FieldError id={id('services-error')} msg={errors.services} />
        </fieldset>

        {values.finderAttached ? (
          <div className="rounded-sm border border-teal/30 bg-mint/60 p-5 sm:col-span-2" data-finder-attached="true">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <label htmlFor={id('finder-text')} className="font-semibold text-navy">
                Your support finder answers
              </label>
              <button type="button" onClick={removeFinder} className="link text-[0.9375rem]">
                Remove these answers
              </button>
            </div>
            <p id={id('finder-hint')} className="mt-1 text-[0.9375rem] text-slate">
              These will be sent with your message. Feel free to edit them.
              {values.finderServices.length
                ? ` Removing them also unticks ${quoteList(values.finderServices)}, which your answers ticked.`
                : ''}
            </p>
            <textarea
              ref={finderRef}
              id={id('finder-text')}
              rows={7}
              className="field mt-3 min-h-[11rem] bg-white text-[0.96875rem] [field-sizing:content]"
              value={values.finderText}
              onChange={(e) => {
                commit({ ...values, finderText: e.target.value })
                if (e.target.value.trim()) {
                  updateFinderSummary(e.target.value)
                  setFinderSaved(e.target.value)
                }
              }}
              aria-describedby={id('finder-hint')}
            />
          </div>
        ) : finderSaved ? (
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-sm border border-line bg-ivory px-5 py-4 text-[0.96875rem] sm:col-span-2" data-finder-offer="true">
            <span className="text-slate">You completed the support finder earlier.</span>
            <span className="flex gap-5">
              <button type="button" onClick={attachFinder} className="link font-medium">
                Add my answers
              </button>
              <button type="button" onClick={removeFinder} className="link text-slate">
                Forget them
              </button>
            </span>
          </div>
        ) : null}
        {finderNotice ? (
          <p aria-hidden="true" className="text-[0.96875rem] text-slate sm:col-span-2" data-finder-notice="true">
            {finderNotice}
          </p>
        ) : null}
        {/* Always present, so screen readers announce the change */}
        <p role="status" className="sr-only">
          {finderNotice}
        </p>

        <div className="sm:col-span-2">
          <label htmlFor={id('message')} className="field-label">
            Message{' '}
            {messageOptional ? <span className="font-normal text-slate">(optional: your answers cover the basics)</span> : null}
          </label>
          <p id={id('message-hint')} className="field-hint">
            A little about your business and what you need is plenty. Please don’t include bank details, passwords or
            sensitive documents.
          </p>
          <textarea
            id={id('message')}
            name="message"
            rows={4}
            required={!messageOptional}
            className="field min-h-[7.5rem] resize-y"
            value={values.message}
            onChange={(e) => update('message', e.target.value)}
            onBlur={() => blur('message')}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy('message', true)}
          />
          <FieldError id={id('message-error')} msg={errors.message} />
        </div>
      </div>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id('honey')}>Leave this field empty</label>
        <input id={id('honey')} type="text" name="_honey" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'error' ? (
        <div role="alert" className="mt-8 rounded-sm border border-danger/30 bg-danger-soft p-5 text-[0.96875rem] text-navy">
          <p className="flex items-center gap-2 font-semibold text-danger">
            <Icon name="alert" size={18} /> Sorry, your message didn’t send.
          </p>
          <p className="mt-2">
            Nothing you’ve typed has been lost. Please try again in a moment, or contact me directly on{' '}
            <a href={site.phone.href} className="link whitespace-nowrap tabular-nums">
              {site.phone.display}
            </a>{' '}
            or at{' '}
            <a href={`mailto:${site.email}`} className="link [overflow-wrap:anywhere]">
              <EmailText email={site.email} />
            </a>
            .
          </p>
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className={cn('btn btn-primary justify-center sm:min-w-[15rem]', status === 'submitting' && 'cursor-wait')}
          disabled={status === 'submitting'}
          aria-disabled={status === 'submitting' || undefined}
        >
          {status === 'submitting' ? (
            <>
              <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Sending…
            </>
          ) : (
            <>
              Send Jackie a message <Icon name="arrow" size={18} />
            </>
          )}
        </button>
        <p className="max-w-[20rem] text-[0.875rem] leading-snug text-slate">
          Your details are only used to reply to your enquiry. See the{' '}
          <a href="/privacy-policy/" className="link">
            privacy policy
          </a>
          .
        </p>
      </div>
      <p className="sr-only" aria-live="polite">
        {status === 'submitting' ? 'Sending your message' : ''}
      </p>
    </form>
  )
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null
  return (
    <p id={id} className="field-error">
      <Icon name="alert" size={16} className="mt-[2px]" />
      <span>{msg}</span>
    </p>
  )
}
