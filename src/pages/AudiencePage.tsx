import { audiencePageBySlug, type AudiencePageContent } from '@/content/audiences'
import { serviceBySlug } from '@/content/services'
import { PageHero } from '@/components/sections/PageHero'
import { FaqSection } from '@/components/sections/FaqSection'
import { CtaBand } from '@/components/sections/CtaBand'
import { Illustration } from '@/components/illustrations'
import { ServiceGlyph } from '@/components/brand/ServiceGlyph'
import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { Icon } from '@/components/ui/Icon'
import { site } from '@/config/site'

/** Page-specific wording, so the audience pages don’t read the same. */
const phrases: Record<AudiencePageContent['slug'], { situations: [string, string]; lead: string; cta: [string, string] }> = {
  'sole-traders': {
    situations: ['Wearing ', 'every hat?'],
    lead: 'When you work for yourself, the paperwork lands on you. It doesn’t have to.',
    cta: ['Ready to hand over ', 'the paperwork?'],
  },
  'small-businesses': {
    situations: ['Has the admin ', 'grown with the business?'],
    lead: 'More customers, more staff and more suppliers usually means more paperwork.',
    cta: ['Let’s talk about ', 'your business.'],
  },
  construction: {
    situations: ['Paperwork piling up ', 'between jobs?'],
    lead: 'CIS, receipts and tax returns don’t stop just because you’re busy on site.',
    cta: ['Get the paperwork ', 'off your plate.'],
  },
}

export default function AudiencePage({ slug }: { slug: AudiencePageContent['slug'] }) {
  const a = audiencePageBySlug[slug]
  return (
    <>
      <PageHero
        eyebrow={a.label}
        title={a.title}
        intro={a.intro}
        actions={
          <>
            <EnquiryLink service={a.enquiryService} location="audience-hero" className="btn btn-primary">
              Speak to Jackie <Icon name="arrow" size={18} />
            </EnquiryLink>
            <a href={site.phone.href} className="btn btn-ghost tabular-nums">
              <Icon name="phone" size={18} className="text-teal-700" /> {site.phone.display}
            </a>
          </>
        }
        aside={<Illustration name={a.illustration} draw className="mx-auto max-w-[17rem] sm:max-w-[22rem] lg:mr-0" />}
      />

      <section aria-labelledby="situations-title" className="section bg-white">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 id="situations-title" className="text-h2">
              {phrases[slug].situations[0]}
              <span className="accent">{phrases[slug].situations[1]}</span>
            </h2>
            <p className="mt-6 max-w-[26rem] text-lead text-slate">{phrases[slug].lead}</p>
          </div>
          <ul className="border-t border-line">
            {a.situations.map((p) => (
              <li key={p} className="reveal flex items-start gap-5 border-b border-line py-5 sm:py-6">
                <span aria-hidden="true" className="mt-[0.95rem] h-0.5 w-5 flex-none rounded-full bg-teal" />
                <span className="font-serif text-[1.3125rem] leading-snug text-navy sm:text-[1.4375rem]">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {a.segments?.length ? (
        <section aria-label="Contractors and subcontractors" className="section bg-white !pt-0">
          <div className="wrap grid gap-6 lg:grid-cols-2 lg:gap-8">
            {a.segments.map((g) => (
              <article
                key={g.id}
                id={g.id}
                aria-labelledby={`${g.id}-title`}
                className="flex scroll-mt-[calc(var(--header-h)+1.5rem)] flex-col rounded-md border border-line bg-ivory p-7 target:border-teal-700 target:ring-2 target:ring-teal/20 sm:p-9"
              >
                <h2 id={`${g.id}-title`} className="text-h3">
                  {g.title}
                </h2>
                <p className="mt-3 text-slate">{g.text}</p>
                <ul className="mt-6 space-y-2.5">
                  {g.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-navy">
                      <Icon name="check" size={18} className="mt-[3px] flex-none text-teal-700" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <EnquiryLink service={g.service} location={`segment-${g.id}`} className="arrow-link mt-auto pt-7">
                  {g.cta}
                  <span className="sr-only">{g.ctaContext}</span> <Icon name="arrow" size={16} />
                </EnquiryLink>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="aud-services-title" className="section bg-ivory">
        <div className="wrap">
          <p className="eyebrow">Services</p>
          <h2 id="aud-services-title" className="mt-5 text-h2">
            How I can <span className="accent">help</span>
          </h2>
          <p className="mt-6 max-w-measure text-lead text-slate">{a.servicesIntro}</p>
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {a.services.map(({ slug: sv, note }) => {
              const s = serviceBySlug[sv]
              return (
                <li key={sv}>
                  {/* Phones: icon, name and arrow share a row and the summary takes the full width */}
                  <a
                    href={`/services/${sv}/`}
                    className="group grid h-full grid-cols-[auto_minmax(0,1fr)_auto] content-start gap-x-4 gap-y-3 rounded-md border border-line bg-white p-6 transition-colors hover:border-teal-700 sm:gap-x-5 sm:gap-y-2 sm:p-8 narrow:grid-cols-[minmax(0,1fr)_auto]"
                  >
                    <ServiceGlyph slug={sv} className="h-9 w-9 self-center text-navy sm:row-span-2 sm:h-10 sm:w-10 sm:self-start" />
                    <span className="narrow:col-span-2 narrow:row-start-2">
                      <span className="block font-serif text-[1.5rem] leading-tight text-navy group-hover:text-teal-700">{s.name}</span>
                      {note ? <span className="mt-1 block text-label font-semibold uppercase text-teal-700">{note}</span> : null}
                    </span>
                    <Icon name="arrow" size={18} className="mt-1.5 text-slate-500 group-hover:text-teal-700 sm:row-span-2 narrow:col-start-2 narrow:row-start-1 narrow:self-center narrow:justify-self-end" />
                    <span className="col-span-3 block text-slate sm:col-span-1 sm:col-start-2 sm:row-start-2 narrow:col-span-2">{s.summary}</span>
                  </a>
                </li>
              )
            })}
          </ul>
          <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-slate">
            Not sure which of these you need?
            <a href="/support-finder/" className="arrow-link" data-track="cta_click" data-track-label={`finder-${a.slug}`}>
              Try the support finder <Icon name="arrow" size={16} />
            </a>
          </p>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="section bg-white">
        <div className="wrap">
          <h2 id="approach-title" className="max-w-[40rem] text-h2">
            What it’s like <span className="accent">working with me</span>
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {a.approach.map((p, i) => (
              <li key={p.title} className="reveal border-t-2 border-teal pt-6" style={{ '--d': `${i * 90}ms` } as React.CSSProperties}>
                <h3 className="font-serif text-[1.5rem] leading-snug text-navy">{p.title}</h3>
                <p className="mt-3 text-slate">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection id="audience-faqs" ids={a.faqIds} intro={a.faqIntro} className="border-t border-line" />

      <CtaBand
        service={a.enquiryService}
        location="audience-cta"
        text={a.ctaText}
        title={
          <>
            {phrases[slug].cta[0]}
            <span className="accent">{phrases[slug].cta[1]}</span>
          </>
        }
      />
    </>
  )
}
