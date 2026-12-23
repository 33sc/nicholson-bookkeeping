import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { EmailText } from '@/components/ui/EmailText'
import { formBackend, site } from '@/config/site'
import { services, serviceBySlug, GENERAL_ENQUIRY, isServiceSlug, type ServiceSlug } from '@/content/services'
import {
  ENQUIRY_ANCHOR,
  SERVICE_EVENT,
  loadFinderAnswers,
  rememberedService,
  rememberService,
  type FinderAnswers,
} from '@/lib/enquiry'
import { track } from '@/lib/analytics'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'

type Field = 'name' | 'email' | 'phone' | 'service' | 'message'
type Errors = Partial<Record<Field, string>>
type Status = 'idle' | 'submitting' | 'success' | 'error'

const GENERAL = 'general'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+()\d\s-]{7,20}$/
/** Submissions faster than this (from first render) are treated as automated. */
const MIN_FILL_MS = 2500

function validate(v: Record<Field, string>): Errors {
  const e: Errors = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!v.email.trim()) e.email = 'Please enter your email address so I can reply.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please check your email address, for example name@example.co.uk.'
  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = 'Please check your phone number, or leave it blank.'
  if (!v.service) e.service = 'Please choose what you’d like help with, or “Not sure yet”.'
  if (!v.message.trim()) e.message = 'Please add a short message about what you need.'
  else if (v.message.trim().length < 10) e.message = 'Could you tell me a little more? A sentence or two is plenty.'
  return e
}

const fieldOrder: Field[] = ['name', 'email', 'phone', 'service', 'message']
const labels: Record<Field, string> = {
  name: 'Name',
  email: 'Email',
  phone: 'Telephone',
  service: 'What would you like help with?',
  message: 'Message',
}

export function ContactForm({ defaultService = null }: { defaultService?: ServiceSlug | null }) {
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const summaryRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLHeadingElement>(null)
  const startedAt = useRef<number>(0)
  const submitting = useRef(false)
  const startedTracking = useRef(false)

  const [values, setValues] = useState<Record<Field, string>>({
    name: '',
    email: '',
    phone: '',
    service: defaultService ?? '',
    message: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [showSummary, setShowSummary] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [finder, setFinder] = useState<FinderAnswers | null>(null)
  const [includeFinder, setIncludeFinder] = useState(true)
  const [finderText, setFinderText] = useState('')
  const [sentName, setSentName] = useState('')

  // Pre-select a service from the URL, the remembered choice, or an in-page link
  useEffect(() => {
    startedAt.current = Date.now()
    // Native validation stays on without JavaScript; with it, our messages take over.
    if (formRef.current) formRef.current.noValidate = true
    const fromUrl = new URLSearchParams(window.location.search).get('service')
    const initial = isServiceSlug(fromUrl) ? fromUrl : (defaultService ?? rememberedService())
    if (initial) {
      // URL and sessionStorage only exist in the browser, so this has to run
      // after hydration; reading them during render would break SSR markup.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValues((v) => ({ ...v, service: initial }))
      rememberService(initial)
    }
    const saved = loadFinderAnswers()
    if (saved) {
      setFinder(saved)
      setFinderText(saved.summary)
      if (!initial && saved.recommended[0]) setValues((v) => ({ ...v, service: saved.recommended[0] }))
    }
    const onSelect = (e: Event) => {
      const slug = (e as CustomEvent<string | null>).detail
      if (isServiceSlug(slug)) setValues((v) => ({ ...v, service: slug }))
    }
    window.addEventListener(SERVICE_EVENT, onSelect)
    return () => window.removeEventListener(SERVICE_EVENT, onSelect)
  }, [defaultService])

  function update(field: Field, value: string) {
    if (!startedTracking.current) {
      startedTracking.current = true
      track('form_start')
    }
    const next = { ...values, [field]: value }
    setValues(next)
    if (field === 'service' && isServiceSlug(value)) rememberService(value)
    if (touched[field] || showSummary) {
      const e = validate(next)
      setErrors((prev) => ({ ...prev, [field]: e[field] }))
    }
  }

  function blur(field: Field) {
    setTouched((t) => ({ ...t, [field]: true }))
    const e = validate(values)
    setErrors((prev) => ({ ...prev, [field]: values[field] ? e[field] : prev[field] }))
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (submitting.current) return

    const found = validate(values)
    setErrors(found)
    setTouched({ name: true, email: true, phone: true, service: true, message: true })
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
    const serviceLabel = isServiceSlug(values.service) ? serviceBySlug[values.service].formLabel : GENERAL_ENQUIRY
    const includeAnswers = finder && includeFinder && finderText.trim()

    try {
      const res = await fetch(formBackend.ajaxEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `New website enquiry: ${serviceLabel}`,
          _template: 'table',
          _captcha: 'false',
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim() || 'Not provided',
          service: serviceLabel,
          message: values.message.trim(),
          ...(includeAnswers ? { support_finder_answers: finderText.trim() } : {}),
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
      track('form_success', { service: isServiceSlug(values.service) ? values.service : 'general' })
      requestAnimationFrame(() => successRef.current?.focus())
    } catch {
      setStatus('error')
      track('form_error')
    } finally {
      submitting.current = false
    }
  }

  const id = (f: string) => `${uid}-${f}`
  const describedBy = (f: Field, hint?: boolean) =>
    [hint ? id(`${f}-hint`) : '', errors[f] ? id(`${f}-error`) : ''].filter(Boolean).join(' ') || undefined
  const errorList = fieldOrder.filter((f) => errors[f])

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
          I’ll read it personally and get back to you using the details you’ve given. If anything is urgent in the
          meantime, you’re welcome to call me on{' '}
          <a href={site.phone.href} className="link tabular-nums">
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
                <a href={`#${id(f)}`} className="link" onClick={(ev) => { ev.preventDefault(); document.getElementById(id(f))?.focus() }}>
                  {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
        <div>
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
        <div>
          <label htmlFor={id('service')} className="field-label">
            {labels.service}
          </label>
          <select
            id={id('service')}
            name="service"
            required
            className="field"
            value={values.service}
            onChange={(e) => update('service', e.target.value)}
            onBlur={() => blur('service')}
            aria-invalid={errors.service ? true : undefined}
            aria-describedby={describedBy('service')}
          >
            <option value="" disabled>
              Please choose
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.formLabel}
              </option>
            ))}
            <option value={GENERAL}>{GENERAL_ENQUIRY}</option>
          </select>
          <FieldError id={id('service-error')} msg={errors.service} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id('message')} className="field-label">
            Message
          </label>
          <p id={id('message-hint')} className="field-hint">
            A little about your business and what you need is plenty. Please don’t include bank details, passwords or
            sensitive documents.
          </p>
          <textarea
            id={id('message')}
            name="message"
            rows={5}
            required
            className="field min-h-[9rem] resize-y"
            value={values.message}
            onChange={(e) => update('message', e.target.value)}
            onBlur={() => blur('message')}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy('message', true)}
          />
          <FieldError id={id('message-error')} msg={errors.message} />
        </div>

        {finder ? (
          <div className="rounded-sm border border-teal/30 bg-mint/60 p-5 sm:col-span-2">
            <div className="flex items-start gap-3">
              <input
                id={id('include-finder')}
                type="checkbox"
                className="mt-1 h-5 w-5 flex-none accent-teal-700"
                checked={includeFinder}
                onChange={(e) => setIncludeFinder(e.target.checked)}
              />
              <label htmlFor={id('include-finder')} className="font-medium text-navy">
                Include my support finder answers
                <span className="mt-0.5 block text-[0.9375rem] font-normal text-slate">
                  These are only sent if this box is ticked. You can edit them below.
                </span>
              </label>
            </div>
            {includeFinder ? (
              <>
                <label htmlFor={id('finder-text')} className="sr-only">
                  Support finder answers
                </label>
                <textarea
                  id={id('finder-text')}
                  rows={5}
                  className="field mt-4 bg-white text-[0.9375rem]"
                  value={finderText}
                  onChange={(e) => setFinderText(e.target.value)}
                />
              </>
            ) : null}
          </div>
        ) : null}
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
            <a href={site.phone.href} className="link tabular-nums">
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
          className={cn('btn btn-primary min-w-[15rem] justify-center', status === 'submitting' && 'cursor-wait')}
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
