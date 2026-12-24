import { featuredServices, supportingServices } from '@/content/services'
import { Illustration } from '@/components/illustrations'
import { ServiceGlyph } from '@/components/brand/ServiceGlyph'
import { Icon } from '@/components/ui/Icon'
import { EnquiryLink } from '@/components/ui/EnquiryLink'

/**
 * Homepage services: two featured services side by side, the other four as a
 * two-column index, and a quiet route into the support finder for anyone who
 * isn't sure which they need.
 */
export function FeaturedServices() {
  return (
    <section id="services" aria-labelledby="services-title" className="section bg-ivory">
      <div className="wrap">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <div>
            <p className="eyebrow">Services</p>
            <h2 id="services-title" className="mt-5 text-h2">
              Support for the paperwork <span className="accent">that matters most.</span>
            </h2>
          </div>
          <p className="max-w-[30rem] text-slate lg:pb-1.5">
            Regular bookkeeping or help with one particular job. I’ll explain exactly what’s involved before we begin.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-8">
          {featuredServices.map((s) => (
            <article key={s.slug} aria-labelledby={`svc-${s.slug}`} className="reveal flex min-w-0 flex-col overflow-hidden rounded-md border border-line bg-white">
              <div className="flex items-end justify-between gap-6 bg-mint/70 px-7 pt-6 sm:px-9 sm:pt-7 narrow:flex-col narrow:items-start narrow:gap-2">
                <p className="pb-6 text-label font-semibold uppercase text-teal-700 sm:pb-7 narrow:pb-0">{s.name}</p>
                <Illustration name={s.illustration} draw className="w-[8.5rem] max-w-[65%] flex-none sm:w-[10.5rem] narrow:self-end" />
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <h3 id={`svc-${s.slug}`} className="text-h3">
                  {s.headline}
                </h3>
                <ul className="mt-5 space-y-2.5">
                  {s.included.slice(0, 3).map((p) => (
                    <li key={p.title} className="flex items-start gap-3 text-navy">
                      <Icon name="check" size={18} className="mt-[3px] flex-none text-teal-700" />
                      <span>{p.title}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-7 gap-y-4 pt-8">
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
        <div className="mt-12 lg:mt-14">
          <h3 className="eyebrow eyebrow--plain mb-5 text-slate-500">Also available</h3>
          <ul className="grid border-t border-navy/15 lg:grid-cols-2 lg:gap-x-12">
            {supportingServices.map((s) => (
              <li key={s.slug} className="reveal border-b border-navy/15">
                <a
                  href={`/services/${s.slug}/`}
                  className="group -mx-3 grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-x-4 rounded-sm px-3 py-5 sm:gap-x-5 narrow:mx-0 narrow:grid-cols-[minmax(0,1fr)_auto] narrow:gap-y-3 narrow:px-0"
                >
                  <ServiceGlyph slug={s.slug} className="h-8 w-8 text-navy transition-colors group-hover:text-teal-700" />
                  <span className="min-w-0 narrow:col-span-2 narrow:row-start-2">
                    <span className="block font-serif text-[1.375rem] leading-tight text-navy transition-colors group-hover:text-teal-700">
                      {s.name}
                    </span>
                    <span className="mt-1 block text-[0.9375rem] leading-snug text-slate">{s.summary}</span>
                  </span>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-navy/15 text-navy transition-all duration-400 ease-out group-hover:border-teal-700 group-hover:bg-teal-700 group-hover:text-white narrow:col-start-2 narrow:row-start-1">
                    <Icon name="arrow" size={17} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support finder route for visitors who aren't sure what they need */}
        <div className="reveal mt-10 flex flex-col gap-5 rounded-md border border-teal/25 bg-white p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-7 lg:mt-12">
          <Illustration name="route" className="hidden w-24 flex-none sm:block" />
          <div className="flex-1">
            <h3 className="font-serif text-[1.5rem] leading-snug text-navy">Not sure what you need?</h3>
            <p className="mt-1.5 max-w-[38rem] text-slate">
              Answer four quick questions and I’ll suggest where to start. It takes about a minute, and nothing is sent
              to me.
            </p>
          </div>
          <a href="/support-finder/" className="btn btn-ghost self-start sm:self-auto" data-track="cta_click" data-track-label="finder-services">
            Try the support finder <Icon name="arrow" size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}
