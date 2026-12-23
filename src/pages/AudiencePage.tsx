import { audiencePageBySlug, type AudiencePageContent } from '@/content/audiences'
import { serviceBySlug } from '@/content/services'
import { PageHero } from '@/components/sections/PageHero'
import { FaqSection } from '@/components/sections/FaqSection'
import { CtaBand } from '@/components/sections/CtaBand'
import { Illustration } from '@/components/illustrations'
import { ServiceGlyph } from '@/components/brand/ServiceGlyph'
import { Bars } from '@/components/brand/Brand'
import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { Icon } from '@/components/ui/Icon'
import { site } from '@/config/site'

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
        aside={
          <div className="rounded-md border border-line bg-white p-8 sm:p-10">
            <Illustration name={a.illustration} draw className="mx-auto max-w-[20rem]" />
          </div>
        }
      />

      <section aria-labelledby="situations-title" className="section bg-white">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 id="situations-title" className="text-h2">
              Sound <span className="accent">familiar?</span>
            </h2>
            <p className="mt-6 max-w-[26rem] text-lead text-slate">You’re certainly not alone, and it’s exactly what I’m here to help with.</p>
          </div>
          <ul className="border-t border-line">
            {a.situations.map((p) => (
              <li key={p} className="reveal flex items-start gap-5 border-b border-line py-5 sm:py-6">
                <Bars className="mt-1.5 h-4 w-4 text-teal" />
                <span className="font-serif text-[1.3125rem] leading-snug text-navy sm:text-[1.4375rem]">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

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
                  <a href={`/services/${sv}/`} className="group flex h-full gap-5 rounded-md border border-line bg-white p-6 transition-colors hover:border-teal-700 sm:p-8">
                    <ServiceGlyph slug={sv} className="h-10 w-10 text-navy" />
                    <span className="flex-1">
                      <span className="block font-serif text-[1.5rem] leading-tight text-navy group-hover:text-teal-700">{s.name}</span>
                      {note ? <span className="mt-1 block text-label font-semibold uppercase text-teal-700">{note}</span> : null}
                      <span className="mt-2 block text-slate">{s.summary}</span>
                    </span>
                    <Icon name="arrow" size={18} className="mt-1.5 text-slate-500 group-hover:text-teal-700" />
                  </a>
                </li>
              )
            })}
          </ul>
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

      <FaqSection id="audience-faqs" ids={a.faqIds} className="border-t border-line" />

      <CtaBand
        service={a.enquiryService}
        location="audience-cta"
        title={
          <>
            Ready to hand over <span className="accent">the paperwork?</span>
          </>
        }
      />
    </>
  )
}
