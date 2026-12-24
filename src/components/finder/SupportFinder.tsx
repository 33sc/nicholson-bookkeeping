import { useEffect, useRef, useState, type FormEvent } from 'react'
import { serviceBySlug, type ServiceSlug } from '@/content/services'
import { ServiceGlyph } from '@/components/brand/ServiceGlyph'
import { Icon } from '@/components/ui/Icon'
import { enquiryHref, saveFinderAnswers, clearFinderAnswers } from '@/lib/enquiry'
import { track } from '@/lib/analytics'
import { site } from '@/config/site'
import { cn } from '@/lib/cn'

/**
 * SUPPORT FINDER
 * Runs entirely in the browser. Answers are not sent anywhere. They are
 * only handed to the enquiry form (sessionStorage, never the URL) when the
 * visitor finishes and chooses to bring them. Starting again, or starting a
 * fresh finder later, clears any earlier handoff. See src/lib/enquiry.ts.
 */

type Opt = { id: string; label: string; hint?: string }

const DESCRIBE: Opt[] = [
  { id: 'individual', label: 'Individual', hint: 'You need help with your own tax affairs, such as a tax return.' },
  { id: 'sole-trader', label: 'Sole trader', hint: 'You’re self-employed and run a business in your own name.' },
  { id: 'limited', label: 'Limited company', hint: 'You run your business through a limited company.' },
  { id: 'cis', label: 'Contractor or subcontractor', hint: 'You work in construction under the CIS.' },
]

const HELP: (Opt & { service?: ServiceSlug })[] = [
  { id: 'bookkeeping', label: 'Everyday bookkeeping', service: 'bookkeeping' },
  { id: 'self-assessment', label: 'Self Assessment', service: 'self-assessment' },
  { id: 'vat', label: 'VAT', service: 'vat-returns' },
  { id: 'payroll', label: 'Payroll', service: 'payroll' },
  { id: 'cis', label: 'CIS', service: 'cis-support' },
  { id: 'catch-up', label: 'Getting up to date', service: 'catch-up-bookkeeping' },
  { id: 'not-sure', label: 'I’m not sure' },
]

const CURRENT: Opt[] = [
  { id: 'spreadsheets', label: 'Spreadsheets' },
  { id: 'software', label: 'Accounting software' },
  { id: 'paper', label: 'Paper receipts' },
  { id: 'bookkeeper', label: 'Another bookkeeper' },
  { id: 'none', label: 'I haven’t got a system yet' },
]

const TIMING: Opt[] = [
  { id: 'asap', label: 'As soon as possible' },
  { id: 'month', label: 'Within the next month' },
  { id: 'quarter', label: 'Within three months' },
  { id: 'exploring', label: 'Just exploring' },
]

interface Answers {
  describe: string
  help: string[]
  current: string
  timing: string
}

const EMPTY: Answers = { describe: '', help: [], current: '', timing: '' }

const STEPS = [
  { key: 'describe', title: 'What best describes you?', type: 'radio', options: DESCRIBE },
  { key: 'help', title: 'What would you like help with?', hint: 'Choose as many as you like.', type: 'checkbox', options: HELP },
  { key: 'current', title: 'How do you keep your records at the moment?', type: 'radio', options: CURRENT },
  { key: 'timing', title: 'How soon would you like support?', type: 'radio', options: TIMING },
] as const

const label = (opts: readonly Opt[], id: string) => opts.find((o) => o.id === id)?.label ?? ''

const ORDER: ServiceSlug[] = [
  'bookkeeping',
  'self-assessment',
  'catch-up-bookkeeping',
  'vat-returns',
  'payroll',
  'cis-support',
]

/** What the visitor asked for themselves. Empty when they chose "I'm not sure". */
function requested(a: Answers): ServiceSlug[] {
  const set = new Set(a.help.map((h) => HELP.find((o) => o.id === h)?.service).filter((s): s is ServiceSlug => !!s))
  return ORDER.filter((s) => set.has(s))
}

/** Suggestions only: shown on the summary, never ticked on the form for the visitor. */
function recommend(a: Answers): ServiceSlug[] {
  const set = new Set<ServiceSlug>()
  for (const h of a.help) {
    const s = HELP.find((o) => o.id === h)?.service
    if (s) set.add(s)
  }
  if (set.size === 0) {
    if (a.describe === 'individual') set.add('self-assessment')
    if (a.describe === 'sole-trader') {
      set.add('bookkeeping')
      set.add('self-assessment')
    }
    if (a.describe === 'limited') set.add('bookkeeping')
    if (a.describe === 'cis') {
      set.add('cis-support')
      set.add('bookkeeping')
    }
  }
  if (a.describe === 'cis' && a.help.includes('not-sure')) set.add('cis-support')
  return ORDER.filter((s) => set.has(s))
}

function notes(a: Answers): string[] {
  const out: string[] = []
  if (a.describe === 'limited')
    out.push(
      'For limited companies I can help with day-to-day bookkeeping, VAT and payroll. If you also need year-end accounts or a Corporation Tax return, mention it when you get in touch and I’ll explain how I can help.',
    )
  if (a.describe === 'cis' && !a.help.includes('cis'))
    out.push('As you work in construction, it’s worth mentioning whether you’re registered under the CIS, so we can make sure it’s covered.')
  if (a.current === 'paper')
    out.push('Paper receipts are absolutely fine as a starting point. We can talk about a simple way to get them to me.')
  if (a.current === 'none')
    out.push('Not having a system yet is nothing to worry about. Part of getting started is agreeing a straightforward way of keeping your records.')
  if (a.current === 'bookkeeper')
    out.push('If you’re moving from another bookkeeper, mention it in your message and we can talk through what’s involved.')
  if (a.help.includes('catch-up'))
    out.push('However far behind things are, there’s no judgement here. We’ll start from where you are.')
  if (a.help.includes('not-sure'))
    out.push('Not being sure what you need is completely normal. We can work it out together when we talk.')
  if (a.timing === 'asap') out.push(`If it’s urgent, you’re welcome to call me on ${site.phone.display}.`)
  if (a.timing === 'exploring')
    out.push('There’s no pressure at all. Have a look around, and get in touch whenever you’re ready, even if it’s just a question.')
  return out
}

/* First-person wording for the summary Jackie receives. */
const WHO: Record<string, string> = {
  individual: 'I’m an individual',
  'sole-trader': 'I’m a sole trader',
  limited: 'I run a limited company',
  cis: 'I’m a contractor or subcontractor',
}
const WANT: Record<string, string> = {
  bookkeeping: 'everyday bookkeeping',
  'self-assessment': 'my Self Assessment tax return',
  vat: 'VAT',
  payroll: 'payroll',
  cis: 'CIS',
  'catch-up': 'bringing my bookkeeping up to date',
}
const NOW: Record<string, string> = {
  spreadsheets: 'I currently keep my records in spreadsheets',
  software: 'I currently use accounting software',
  paper: 'I currently keep paper receipts',
  bookkeeper: 'I currently work with another bookkeeper',
  none: 'I haven’t got a system for my records yet',
}
const WHEN: Record<string, string> = {
  asap: 'would ideally like support as soon as possible',
  month: 'would ideally like support within the next month',
  quarter: 'would ideally like support within the next three months',
  exploring: 'am just exploring my options for now',
}

function joinList(items: string[]) {
  return items.length < 2 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

function personalSummary(a: Answers, recs: ServiceSlug[]) {
  const who = WHO[a.describe] ?? 'I’m'
  const wants = a.help.filter((h) => WANT[h]).map((h) => WANT[h])
  const first = a.help.includes('not-sure') || wants.length === 0
    ? `${who} and I’m not sure exactly what help I need yet.`
    : `${who} and would like help with ${joinList(wants)}.`
  const second = NOW[a.current] && WHEN[a.timing] ? `${NOW[a.current]} and ${WHEN[a.timing]}.` : ''
  // Only worth saying when the suggestions add something to what they asked for.
  const asked = requested(a)
  const extra = recs.some((s) => !asked.includes(s))
  const third = recs.length && extra
    ? `The support finder suggested ${joinList(recs.map((s) => serviceBySlug[s].name))} as a possible starting point.`
    : ''
  return [first, second, third].filter(Boolean).join('\n\n')
}

function Progress({ step }: { step: number }) {
  return (
    <div className="flex items-end gap-1.5" aria-hidden="true">
      {STEPS.map((_, i) => (
        <span
          key={i}
          className={cn(
            'w-2.5 rounded-[1px] transition-colors duration-400',
            i <= step ? 'bg-teal' : 'bg-navy/15',
          )}
          style={{ height: `${0.75 + i * 0.4}rem` }}
        />
      ))}
    </div>
  )
}

export function SupportFinder() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>(EMPTY)
  const [error, setError] = useState('')
  const [bring, setBring] = useState(true)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const started = useRef(false)
  const firstRender = useRef(true)
  const done = step >= STEPS.length

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    headingRef.current?.focus()
  }, [step])

  useEffect(() => {
    if (done) track('finder_complete', { describe: answers.describe, timing: answers.timing })
  }, [done]) // eslint-disable-line react-hooks/exhaustive-deps

  function choose(key: keyof Answers, id: string, multi: boolean) {
    if (!started.current) {
      started.current = true
      // A fresh finder replaces any answers handed over earlier in this tab.
      clearFinderAnswers()
      track('finder_start')
    }
    setError('')
    setAnswers((a) => {
      if (!multi) return { ...a, [key]: id }
      const cur = a.help
      if (id === 'not-sure') return { ...a, help: cur.includes('not-sure') ? [] : ['not-sure'] }
      const without = cur.filter((h) => h !== 'not-sure')
      return { ...a, help: without.includes(id) ? without.filter((h) => h !== id) : [...without, id] }
    })
  }

  function next(e: FormEvent) {
    e.preventDefault()
    const s = STEPS[step]
    const v = answers[s.key as keyof Answers]
    if (!v || (Array.isArray(v) && v.length === 0)) {
      setError(s.type === 'checkbox' ? 'Please choose at least one option.' : 'Please choose an option to continue.')
      return
    }
    setStep(step + 1)
  }

  function restart() {
    setAnswers(EMPTY)
    setStep(0)
    setError('')
    clearFinderAnswers()
  }

  const recs = done ? recommend(answers) : []

  const summary = done ? personalSummary(answers, recs) : ''

  function goToEnquiry() {
    if (bring) saveFinderAnswers({ ...answers, requested: requested(answers), recommended: recs, summary })
    else clearFinderAnswers()
    track('cta_click', { location: 'finder-summary', brought: bring ? 'yes' : 'no' })
  }

  return (
    <div className="finder relative">
      <div className="nojs-only rounded-md border border-line bg-white p-8">
        <p className="font-serif text-h3 text-navy">The support finder needs JavaScript</p>
        <p className="mt-3 text-slate">
          You can still browse <a href="/services/" className="link">all services</a> or{' '}
          <a href="/contact/" className="link">send me a message</a>, and I’ll help you work out what you need.
        </p>
      </div>

      <div className="js-only overflow-hidden rounded-md border border-line bg-white shadow-soft">
        {/* Status bar */}
        <div className="flex items-center justify-between gap-4 border-b border-line bg-ivory px-6 py-4 sm:px-10">
          <div className="flex items-center gap-3 sm:gap-4">
            <Progress step={done ? STEPS.length - 1 : step} />
            <p className="whitespace-nowrap text-[0.9375rem] font-medium text-navy" aria-live="polite">
              {done ? 'Your summary' : `Question ${step + 1} of ${STEPS.length}`}
            </p>
          </div>
          {step > 0 ? (
            <button type="button" onClick={restart} className="-mr-2 inline-flex items-center gap-2 whitespace-nowrap rounded-sm px-2 py-1.5 text-[0.9375rem] text-slate hover:text-navy">
              <Icon name="restart" size={17} /> Start again
            </button>
          ) : null}
        </div>

        {!done ? (
          <form onSubmit={next} noValidate className="px-6 py-8 sm:px-10 sm:py-10">
            {STEPS.map((s, i) =>
              i !== step ? null : (
                <fieldset key={s.key} className="finder-step" aria-describedby={error ? 'finder-error' : undefined}>
                  <legend className="w-full">
                    <h2 ref={headingRef} tabIndex={-1} className="text-h3 focus:outline-none">
                      {s.title}
                    </h2>
                  </legend>
                  {'hint' in s ? <p className="mt-2 text-slate">{s.hint}</p> : null}
                  <div className={cn('mt-7 grid gap-3', s.options.length > 4 && 'sm:grid-cols-2')}>
                    {s.options.map((o) => {
                      const multi = s.type === 'checkbox'
                      const val = answers[s.key as keyof Answers]
                      const checked = multi ? (val as string[]).includes(o.id) : val === o.id
                      return (
                        <label
                          key={o.id}
                          className={cn(
                            'group relative flex cursor-pointer items-start gap-4 rounded-sm border px-5 py-4 transition-colors duration-250 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-teal-700/35 has-[:focus-visible]:ring-offset-2',
                            checked ? 'border-teal-700 bg-mint/60' : 'border-line hover:border-navy/30',
                          )}
                        >
                          <input
                            type={multi ? 'checkbox' : 'radio'}
                            name={s.key}
                            value={o.id}
                            checked={checked}
                            onChange={() => choose(s.key as keyof Answers, o.id, multi)}
                            className="mt-1 h-[1.125rem] w-[1.125rem] flex-none accent-teal-700"
                          />
                          <span>
                            <span className="block font-medium text-navy">{o.label}</span>
                            {'hint' in o && o.hint ? <span className="mt-0.5 block text-[0.9375rem] text-slate">{o.hint}</span> : null}
                          </span>
                        </label>
                      )
                    })}
                  </div>
                </fieldset>
              ),
            )}
            {error ? (
              <p id="finder-error" role="alert" className="field-error mt-4">
                <Icon name="alert" size={16} className="mt-[2px]" /> <span>{error}</span>
              </p>
            ) : null}
            <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
              {step > 0 ? (
                <button type="button" onClick={() => { setError(''); setStep(step - 1) }} className="btn btn-ghost">
                  <Icon name="back" size={18} /> Back
                </button>
              ) : (
                <span />
              )}
              <button type="submit" className="btn btn-primary">
                {step === STEPS.length - 1 ? 'See my summary' : 'Next question'} <Icon name="arrow" size={18} />
              </button>
            </div>
          </form>
        ) : (
          <div className="finder-step px-6 py-8 sm:px-10 sm:py-10">
            <h2 ref={headingRef} tabIndex={-1} className="text-h3 focus:outline-none">
              {recs.length ? 'Here’s where I’d suggest starting.' : 'Let’s talk it through together.'}
            </h2>

            {recs.length ? (
              <>
                <p className="mt-7 text-label font-semibold uppercase text-teal-700">Services that may suit you</p>
                <ul className="mt-4 space-y-3">
                  {recs.map((slug) => {
                    const s = serviceBySlug[slug]
                    return (
                      <li key={slug}>
                        <a href={`/services/${slug}/`} className="group flex items-start gap-4 rounded-sm border border-line p-4 transition-colors hover:border-teal-700 sm:p-5">
                          <ServiceGlyph slug={slug} className="mt-0.5 h-8 w-8 text-navy" />
                          <span className="flex-1">
                            <span className="block font-serif text-[1.25rem] leading-tight text-navy group-hover:text-teal-700">{s.name}</span>
                            <span className="mt-1 block text-[0.9375rem] text-slate">{s.summary}</span>
                          </span>
                          <Icon name="arrow" size={18} className="mt-1 text-slate-500 group-hover:text-teal-700" />
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </>
            ) : null}

            {notes(answers).length ? (
              <div className="mt-8 space-y-3 text-slate">
                {notes(answers).map((n) => (
                  <p key={n} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-1.5 flex-none rounded-full bg-teal" />
                    <span>{n}</span>
                  </p>
                ))}
              </div>
            ) : null}

            <h3 className="mt-10 text-label font-semibold uppercase text-slate-500">Your answers</h3>
            <dl className="mt-3 grid gap-x-8 gap-y-4 border-y border-line py-5 text-[0.96875rem] sm:grid-cols-2">
              {[
                ['You are', label(DESCRIBE, answers.describe), 0],
                ['Help with', answers.help.map((h) => label(HELP, h)).join(', '), 1],
                ['Your records now', label(CURRENT, answers.current), 2],
                ['Timing', label(TIMING, answers.timing), 3],
              ].map(([k, v, i]) => (
                <div key={k as string}>
                  <dt className="flex items-start justify-between gap-4">
                    <span className="text-label font-semibold uppercase text-slate-500">{k}</span>
                    <button type="button" className="link flex-none text-[0.875rem]" onClick={() => setStep(i as number)}>
                      Change<span className="sr-only"> {String(k).toLowerCase()}</span>
                    </button>
                  </dt>
                  <dd className="mt-1 text-navy">{v}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-8 rounded-sm bg-ivory p-4 text-[0.9375rem] text-slate">
              This is a starting point, not financial or tax advice. I’ll confirm exactly what you need once we’ve had a
              chance to talk.
            </p>

            <div className="mt-8 border-t border-line pt-8">
              <label className="flex items-start gap-3 text-[0.96875rem] text-navy">
                <input type="checkbox" checked={bring} onChange={(e) => setBring(e.target.checked)} className="mt-1 h-[1.125rem] w-[1.125rem] flex-none accent-teal-700" />
                <span>
                  Bring my answers to the enquiry form
                  <span className="block text-[0.9375rem] text-slate">Nothing is sent until you choose to send a message.</span>
                </span>
              </label>
              {bring ? (
                <div className="mt-4 rounded-sm border-l-2 border-teal bg-ivory px-5 py-4 text-[0.9375rem] text-navy">
                  <p className="text-label font-semibold uppercase text-slate-500">What Jackie will see</p>
                  {summary.split('\n\n').map((line) => (
                    <p key={line} className="mt-2">
                      {line}
                    </p>
                  ))}
                </div>
              ) : null}
              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href={enquiryHref(null, { fromFinder: bring })}
                  onClick={goToEnquiry}
                  className="btn btn-primary"
                >
                  Speak to Jackie about this <Icon name="arrow" size={18} />
                </a>
                <button type="button" onClick={restart} className="btn btn-ghost">
                  <Icon name="restart" size={17} /> Start again
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
