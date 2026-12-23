import { featuredServices, supportingServices } from '@/content/services'
import { Illustration } from '@/components/illustrations'
import { ServiceGlyph } from '@/components/brand/ServiceGlyph'
import { Icon } from '@/components/ui/Icon'
import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { cn } from '@/lib/cn'

export function FeaturedServices({ headingLevel = 'h2', eyebrow = 'Services' }: { headingLevel?: 'h1' | 'h2'; eyebrow?: string }) {
  const Sub = headingLevel === 'h1' ? 'h2' : 'h3'
  return (
    <section id="services" aria-labelledby="services-title" className="section bg-ivory">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <SectionHeading
            id="services-title"
            as={headingLevel}
            size={headingLevel === 'h1' ? 'h1' : 'h2'}
            eyebrow={eyebrow}
            title={
              <>
                Support for the paperwork <span className="accent">that matters most.</span>
              </>
            }
          />
          <p className="max-w-measure text-lead text-slate lg:pb-2">
            Whether you need regular bookkeeping or help with one particular job, I’ll explain exactly what’s
            involved before we begin.
          </p>
        </div>

        {/* Featured: two editorial spreads */}
        <div className="mt-14 space-y-6 lg:mt-20 lg:space-y-8">
          {featuredServices.map((s, i) => (
            <article
              key={s.slug}
              aria-labelledby={`svc-${s.slug}`}
              className={cn(
                'reveal grid overflow-hidden rounded-md border border-line bg-white',
                i % 2 === 1 ? 'md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]' : 'md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]',
              )}
            >
              <div
                className={cn(
                  'relative flex items-center justify-center bg-mint/70 px-10 py-6 sm:py-10 md:py-14',
                  i % 2 === 1 && 'md:order-2',
                )}
              >
                <Illustration name={s.illustration} draw className="max-w-[12rem] sm:max-w-[18rem]" />
              </div>
              <div className="flex flex-col p-7 sm:p-10 lg:p-12">
                <p className="text-label font-semibold uppercase text-teal-700">{s.name}</p>
                <Sub id={`svc-${s.slug}`} className="mt-3 text-h3">
                  {s.headline}
                </Sub>
                <p className="mt-4 max-w-[36rem] text-slate">{s.summary}</p>
                <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {s.included.slice(0, 4).map((p) => (
                    <li key={p.title} className="flex items-start gap-3 text-[0.96875rem] text-navy">
                      <Icon name="check" size={18} className="mt-[3px] text-teal-700" />
                      <span>{p.title}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-8 gap-y-4 pt-9">
                  <a href={`/services/${s.slug}/`} className="btn btn-primary">
                    Find out more<span className="sr-only"> about {s.name}</span>
                    <Icon name="arrow" size={18} />
                  </a>
                  <EnquiryLink service={s.slug} location="services-featured" className="arrow-link">
                    {s.enquiryLabel}
                  </EnquiryLink>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Supporting services: an index, not another card grid */}
        <div className="mt-16 lg:mt-20">
          <p className="eyebrow eyebrow--plain mb-6 text-slate-500">Also available</p>
          <ul className="border-t border-navy/15">
            {supportingServices.map((s) => (
              <li key={s.slug} className="reveal border-b border-navy/15">
                <a
                  href={`/services/${s.slug}/`}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 py-6 sm:grid-cols-[3rem_minmax(0,14rem)_1fr_auto] sm:gap-x-8"
                >
                  <ServiceGlyph slug={s.slug} className="h-8 w-8 text-navy transition-colors group-hover:text-teal-700" />
                  <span className="font-serif text-[1.375rem] leading-tight text-navy transition-colors group-hover:text-teal-700 sm:text-[1.5rem]">
                    {s.name}
                  </span>
                  <span className="col-start-2 row-start-2 mt-1 text-[0.96875rem] text-slate sm:col-start-3 sm:row-start-1 sm:mt-0">
                    {s.headline}
                  </span>
                  <span className="col-start-3 row-span-2 row-start-1 grid h-11 w-11 place-items-center rounded-full border border-navy/15 text-navy transition-all duration-400 ease-out group-hover:border-teal-700 group-hover:bg-teal-700 group-hover:text-white sm:col-start-4 sm:row-span-1">
                    <Icon name="arrow" size={18} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
