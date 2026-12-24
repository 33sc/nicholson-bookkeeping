import { PageHero } from '@/components/sections/PageHero'
import { FinderIntro } from '@/components/sections/FinderIntro'
import { CtaBand } from '@/components/sections/CtaBand'
import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { Icon } from '@/components/ui/Icon'
import { ServiceGlyph } from '@/components/brand/ServiceGlyph'
import { services } from '@/content/services'

/**
 * Services index: every service side by side with what's included and who
 * it suits, so visitors can compare at a glance. (The homepage uses the
 * editorial "featured" layout instead.)
 */
export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Bookkeeping and tax support, <span className="accent">explained clearly.</span>
          </>
        }
        intro="From everyday bookkeeping to Self Assessment, VAT, payroll and CIS, I’ll look after the parts of your finances that take up your time, and explain everything in plain English."
        actions={
          <>
            <EnquiryLink location="services-hero" className="btn btn-primary">
              Speak to Jackie <Icon name="arrow" size={18} />
            </EnquiryLink>
            <a href="/support-finder/" className="btn btn-ghost">
              Help me choose
            </a>
          </>
        }
        aside={
          <nav aria-label="Services on this page" className="rounded-md border border-line bg-white p-6 sm:p-8 lg:ml-auto lg:max-w-[22rem]">
            <p className="text-label font-semibold uppercase tracking-[0.14em] text-slate-500">Jump to</p>
            <ul className="mt-4 divide-y divide-line">
              {services.map((s) => (
                <li key={s.slug}>
                  <a href={`#${s.slug}`} className="group flex items-center gap-3.5 py-3 text-[0.96875rem] font-medium text-navy hover:text-teal-700">
                    <ServiceGlyph slug={s.slug} className="h-6 w-6 flex-none text-navy/70 group-hover:text-teal-700" />
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <section aria-labelledby="all-services-title" className="section bg-white">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <h2 id="all-services-title" className="text-h2">
              Six ways I can <span className="accent">help.</span>
            </h2>
            <p className="max-w-measure text-slate lg:pb-2">
              Use one on its own or combine a few. We’ll agree exactly what’s included before we start, so you always know what I’m looking after.
            </p>
          </div>

          <ol className="mt-12 border-t border-navy/20 lg:mt-16">
            {services.map((s, i) => (
              <li key={s.slug} id={s.slug} className="reveal scroll-mt-[calc(var(--header-h)+1.5rem)] border-b border-navy/20 py-10 lg:py-12">
                <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)]">
                  <div>
                    <div className="flex items-center gap-4">
                      <span aria-hidden="true" className="font-serif text-[1.125rem] italic text-teal-700">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <ServiceGlyph slug={s.slug} className="h-8 w-8 text-navy" />
                    </div>
                    <h3 className="mt-5 font-serif text-[1.875rem] leading-tight text-navy sm:text-[2.125rem]">
                      <a href={`/services/${s.slug}/`} className="hover:text-teal-700">
                        {s.name}
                      </a>
                    </h3>
                    <p className="mt-3 text-lead text-slate">{s.headline}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <a href={`/services/${s.slug}/`} className="arrow-link">
                        Find out more<span className="sr-only"> about {s.name}</span> <Icon name="arrow" size={16} />
                      </a>
                      <EnquiryLink service={s.slug} location="services-index" className="text-[0.96875rem] font-semibold text-navy underline decoration-navy/25 underline-offset-4 hover:text-teal-700 hover:decoration-teal-700">
                        {s.enquiryLabel}
                      </EnquiryLink>
                    </div>
                  </div>
                  <div>
                    <p className="text-label font-semibold uppercase tracking-[0.14em] text-slate-500">What’s included</p>
                    <ul className="mt-4 space-y-2.5">
                      {s.included.map((p) => (
                        <li key={p.title} className="flex gap-3 text-navy">
                          <Icon name="check" size={16} className="mt-1 flex-none text-teal-700" />
                          {p.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-label font-semibold uppercase tracking-[0.14em] text-slate-500">Suits</p>
                    <ul className="mt-4 space-y-2.5 text-slate">
                      {s.suitableFor.map((a) => (
                        <li key={a.title}>{a.title}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FinderIntro />
      <CtaBand
        location="services-cta"
        title={
          <>
            Not sure which service you need? <span className="accent">Just ask.</span>
          </>
        }
        text="Tell me a little about your situation and I’ll suggest where to start."
      />
    </>
  )
}
