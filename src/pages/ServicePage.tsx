import { serviceBySlug, type ServiceSlug } from '@/content/services'
import { PageHero } from '@/components/sections/PageHero'
import { FaqSection } from '@/components/sections/FaqSection'
import { Testimonials } from '@/components/sections/Testimonials'
import { CtaBand } from '@/components/sections/CtaBand'
import { Illustration } from '@/components/illustrations'
import { ServiceGlyph } from '@/components/brand/ServiceGlyph'
import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { Icon } from '@/components/ui/Icon'
import { site } from '@/config/site'

/** Page-specific wording, so no two service pages read the same. */
const phrases: Record<ServiceSlug, { faq: string; cta: string; pains: [string, string]; painsLead: string; ctaText: string; included: string }> = {
  bookkeeping: {
    faq: 'bookkeeping',
    cta: 'your bookkeeping',
    pains: ['Does this sound like ', 'your books?'],
    painsLead: 'Everyday bookkeeping is easy to put off, until suddenly it isn’t.',
    ctaText: 'Tell me how you keep your records at the moment, however informal, and we’ll work out the simplest way forward.',
    included: 'We’ll agree exactly what’s included, and how often, before we start.',
  },
  'self-assessment': {
    faq: 'Self Assessment',
    cta: 'your tax return',
    pains: ['Dreading ', 'the tax return?'],
    painsLead: 'You’re far from the only one. Most people would rather do almost anything else.',
    ctaText: 'Get in touch whenever you’re ready. I’ll explain what I need from you in plain English.',
    included: 'Before anything starts, I’ll tell you exactly what I need from you.',
  },
  'vat-returns': {
    faq: 'VAT returns',
    cta: 'your VAT returns',
    pains: ['Does VAT day ', 'creep up on you?'],
    painsLead: 'Quarterly deadlines have a habit of arriving at the busiest moment.',
    ctaText: 'Tell me a little about your business and how you record your VAT today, and we’ll take it from there.',
    included: 'We’ll agree what’s included, and how your records reach me each quarter, before we start.',
  },
  payroll: {
    faq: 'payroll',
    cta: 'your payroll',
    pains: ['Is payday more stressful ', 'than it should be?'],
    painsLead: 'Paying your team correctly shouldn’t take over your week.',
    ctaText: 'Whether you employ one person or several, let’s talk about how your payroll runs now.',
    included: 'We’ll agree how often you pay your staff, and exactly what’s included, before the first pay run.',
  },
  'cis-support': {
    faq: 'CIS',
    cta: 'your CIS paperwork',
    pains: ['Is CIS paperwork ', 'piling up?'],
    painsLead: 'Time on site is time away from the admin, and CIS doesn’t wait.',
    ctaText: 'Contractor or subcontractor, tell me where things stand and I’ll explain how I can help.',
    included: 'Contractor, subcontractor or both, we’ll agree what’s included before we start.',
  },
  'catch-up-bookkeeping': {
    faq: 'catching up',
    cta: 'getting you up to date',
    pains: ['Has it all got ', 'a bit behind?'],
    painsLead: 'It happens to far more people than you’d think, usually because work and life got busy.',
    ctaText: 'There’s no need to tidy anything up first, and no judgement. Just tell me roughly where things are.',
    included: 'We’ll agree which period to bring up to date, and what’s included, before we start.',
  },
}

export default function ServicePage({ slug }: { slug: ServiceSlug }) {
  const s = serviceBySlug[slug]
  return (
    <>
      <PageHero
        eyebrow={s.name}
        title={s.headline}
        intro={s.intro}
        actions={
          <>
            <EnquiryLink service={s.slug} location="service-hero" className="btn btn-primary">
              {s.enquiryLabel} <Icon name="arrow" size={18} />
            </EnquiryLink>
            <a href={site.phone.href} className="btn btn-ghost tabular-nums">
              <Icon name="phone" size={18} className="text-teal-700" /> {site.phone.display}
            </a>
          </>
        }
        aside={<Illustration name={s.illustration} draw className="mx-auto max-w-[17rem] sm:max-w-[22rem] lg:mr-0" />}
      />

      {/* Pain points */}
      <section aria-labelledby="pains-title" className="section bg-white">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 id="pains-title" className="text-h2">
              {phrases[slug].pains[0]}
              <span className="accent">{phrases[slug].pains[1]}</span>
            </h2>
            <p className="mt-6 max-w-[26rem] text-lead text-slate">{phrases[slug].painsLead}</p>
          </div>
          <ul className="border-t border-line">
            {s.pains.map((p, i) => (
              <li key={p} className="reveal flex items-start gap-5 border-b border-line py-5 sm:py-6" style={{ '--d': `${i * 70}ms` } as React.CSSProperties}>
                <span aria-hidden="true" className="mt-[0.95rem] h-0.5 w-5 flex-none rounded-full bg-teal" />
                <span className="font-serif text-[1.3125rem] leading-snug text-navy sm:text-[1.4375rem]">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What's included */}
      <section aria-labelledby="included-title" className="section bg-ivory">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <div>
              <p className="eyebrow">What’s included</p>
              <h2 id="included-title" className="mt-5 text-h2">
                How I can <span className="accent">help.</span>
              </h2>
            </div>
            <p className="max-w-measure text-slate lg:pb-2">
              {phrases[slug].included}
            </p>
          </div>
          <ol className="mt-12 grid gap-x-12 border-t border-navy/15 md:grid-cols-2">
            {s.included.map((p, i) => (
              <li key={p.title} className="reveal grid grid-cols-[2.75rem_1fr] gap-x-4 border-b border-navy/15 py-7 narrow:grid-cols-1 narrow:gap-y-2">
                <span aria-hidden="true" className="font-serif text-[1.25rem] italic text-teal-700">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-sans text-[1.0625rem] font-semibold text-navy">{p.title}</h3>
                  <p className="mt-1.5 text-slate">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Who it's for + benefits */}
      <section aria-labelledby="fit-title" className="section bg-white">
        <div className="wrap grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Who it’s for</p>
            <h2 id="fit-title" className="mt-5 text-h2">
              Is this <span className="accent">right for you?</span>
            </h2>
            <ul className="mt-10 space-y-6">
              {s.suitableFor.map((a) => (
                <li key={a.title} className="border-l-2 border-teal pl-5">
                  <h3 className="font-sans text-[1.0625rem] font-semibold text-navy">
                    {a.href ? (
                      <a href={a.href} className="-my-1 inline-block py-1 hover:text-teal-700">
                        {a.title}
                      </a>
                    ) : (
                      a.title
                    )}
                  </h3>
                  <p className="mt-1.5 text-slate">{a.text}</p>
                  {a.href ? (
                    <a href={a.href} className="arrow-link mt-2 text-[0.9375rem]">
                      Find out more<span className="sr-only"> about {a.title.toLowerCase()}</span> <Icon name="arrow" size={16} />
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-md bg-mint p-8 sm:p-10 lg:p-12">
            <p className="eyebrow">The difference it makes</p>
            <h2 className="mt-5 text-h3">What you can expect</h2>
            <ul className="mt-8 space-y-6">
              {s.benefits.map((b) => (
                <li key={b.title} className="flex items-start gap-4 narrow:flex-col narrow:gap-2">
                  <span className="mt-0.5 grid h-8 w-8 flex-none place-items-center rounded-full bg-white text-teal-700">
                    <Icon name="check" size={16} />
                  </span>
                  <div>
                    <h3 className="font-sans text-[1.0625rem] font-semibold text-navy">{b.title}</h3>
                    <p className="mt-1 text-navy/75">{b.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Testimonials service={s.slug} />
      <FaqSection
        id="service-faqs"
        ids={s.faqIds}
        intro={`Anything else you’d like to know about ${phrases[slug].faq}? Call or message me and I’ll talk you through it.`}
        title={
          <>
            Questions about <span className="accent">{phrases[slug].faq}</span>
          </>
        }
      />

      {/* Related services */}
      <section aria-labelledby="related-title" className="section border-t border-line bg-ivory">
        <div className="wrap">
          <h2 id="related-title" className="text-h3">
            You might also be interested in
          </h2>
          <ul className="mt-8 border-t border-navy/15">
            {s.related.map((r) => {
              const rel = serviceBySlug[r]
              return (
                <li key={r} className="border-b border-navy/15">
                  <a href={`/services/${r}/`} className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-5 py-5 narrow:grid-cols-[minmax(0,1fr)_auto] narrow:gap-y-3">
                    <ServiceGlyph slug={r} className="h-8 w-8 text-navy" />
                    <span className="min-w-0 narrow:col-span-2 narrow:row-start-2 sm:flex sm:items-baseline sm:gap-6">
                      <span className="block font-serif text-[1.375rem] leading-tight text-navy group-hover:text-teal-700 sm:w-[16rem] sm:flex-none">{rel.name}</span>
                      <span className="mt-1 block text-[0.96875rem] text-slate sm:mt-0">{rel.summary}</span>
                    </span>
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-navy/20 text-navy transition-colors group-hover:border-teal-700 group-hover:bg-teal-700 group-hover:text-white narrow:col-start-2 narrow:row-start-1">
                      <Icon name="arrow" size={16} />
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
          <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-slate">
            Not sure which service you need?
            <a href="/support-finder/" className="arrow-link" data-track="cta_click" data-track-label={`finder-${s.slug}`}>
              Try the support finder <Icon name="arrow" size={16} />
            </a>
          </p>
        </div>
      </section>

      <CtaBand
        service={s.slug}
        label={s.enquiryLabel}
        location="service-cta"
        text={phrases[slug].ctaText}
        title={
          <>
            Let’s talk about <span className="accent">{phrases[slug].cta}.</span>
          </>
        }
      />
    </>
  )
}
