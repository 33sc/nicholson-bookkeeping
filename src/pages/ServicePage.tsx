import { serviceBySlug, type ServiceSlug } from '@/content/services'
import { PageHero } from '@/components/sections/PageHero'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { FaqSection } from '@/components/sections/FaqSection'
import { Testimonials } from '@/components/sections/Testimonials'
import { CtaBand } from '@/components/sections/CtaBand'
import { Illustration } from '@/components/illustrations'
import { ServiceGlyph } from '@/components/brand/ServiceGlyph'
import { Bars } from '@/components/brand/Brand'
import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { Icon } from '@/components/ui/Icon'
import { site } from '@/config/site'

const phrases: Record<ServiceSlug, { faq: string; cta: string }> = {
  bookkeeping: { faq: 'bookkeeping', cta: 'your bookkeeping' },
  'self-assessment': { faq: 'Self Assessment', cta: 'your tax return' },
  'vat-returns': { faq: 'VAT returns', cta: 'your VAT returns' },
  payroll: { faq: 'payroll', cta: 'your payroll' },
  'cis-support': { faq: 'CIS', cta: 'your CIS returns' },
  'catch-up-bookkeeping': { faq: 'catching up', cta: 'getting you up to date' },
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
        aside={
          <div className="rounded-md border border-line bg-white p-8 sm:p-10">
            <Illustration name={s.illustration} draw className="mx-auto max-w-[20rem]" />
          </div>
        }
      />

      {/* Pain points */}
      <section aria-labelledby="pains-title" className="section bg-white">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 id="pains-title" className="text-h2">
              Sound <span className="accent">familiar?</span>
            </h2>
            <p className="mt-6 max-w-[26rem] text-lead text-slate">If any of these ring true, you’re in the right place.</p>
          </div>
          <ul className="border-t border-line">
            {s.pains.map((p, i) => (
              <li key={p} className="reveal flex items-start gap-5 border-b border-line py-5 sm:py-6" style={{ '--d': `${i * 70}ms` } as React.CSSProperties}>
                <Bars className="mt-1.5 h-4 w-4 text-teal" />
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
              Every business is different, so we’ll agree exactly what’s included before we start.
            </p>
          </div>
          <ol className="mt-12 grid gap-x-12 border-t border-navy/15 md:grid-cols-2">
            {s.included.map((p, i) => (
              <li key={p.title} className="reveal grid grid-cols-[2.75rem_1fr] gap-x-4 border-b border-navy/15 py-7">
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
                      <a href={a.href} className="hover:text-teal-700">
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
                <li key={b.title} className="flex items-start gap-4">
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

      <HowItWorks />
      <Testimonials service={s.slug} />
      <FaqSection
        id="service-faqs"
        ids={s.faqIds}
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
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {s.related.map((r) => {
              const rel = serviceBySlug[r]
              return (
                <li key={r}>
                  <a href={`/services/${r}/`} className="group flex h-full flex-col rounded-md border border-line bg-white p-6 transition-colors hover:border-teal-700">
                    <ServiceGlyph slug={r} className="h-9 w-9 text-navy" />
                    <span className="mt-5 font-serif text-[1.375rem] leading-tight text-navy group-hover:text-teal-700">{rel.name}</span>
                    <span className="mt-2 text-[0.96875rem] text-slate">{rel.summary}</span>
                    <span className="mt-auto pt-5 text-teal-700">
                      <Icon name="arrow" size={18} />
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <CtaBand
        service={s.slug}
        label={s.enquiryLabel}
        location="service-cta"
        title={
          <>
            Let’s talk about <span className="accent">{phrases[slug].cta}.</span>
          </>
        }
      />
    </>
  )
}
