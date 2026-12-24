import { useRef, useState, type KeyboardEvent } from 'react'
import { audienceTabs } from '@/content/audiences'
import { serviceBySlug } from '@/content/services'
import { Illustration } from '@/components/illustrations'
import { ServiceGlyph } from '@/components/brand/ServiceGlyph'
import { Icon } from '@/components/ui/Icon'
import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { cn } from '@/lib/cn'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'

/**
 * WAI-ARIA tabs (automatic activation, arrow/Home/End keys).
 * Without JavaScript every panel is shown in sequence with its own label,
 * and the tab list is hidden (see .tabs-js rules in index.css).
 */
export function WhoIHelpTabs({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const Heading = headingLevel
  const PanelHeading = headingLevel === 'h1' ? 'h2' : 'h3'

  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = audienceTabs.length - 1
    let next: number | null = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = i === last ? 0 : i + 1
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = i === 0 ? last : i - 1
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = last
    if (next === null) return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="who-we-help" aria-labelledby="who-title" className="section on-dark relative overflow-hidden bg-navy text-white">
      <svg viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-48 w-full text-white/[0.06]" fill="none">
        <path d="M0 260C260 330 700 300 1200 20" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="wrap relative">
        {headingLevel === 'h1' ? <Breadcrumbs dark className="-mt-6 mb-12 sm:-mt-10 lg:-mt-14" /> : null}
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <div>
            <p className="eyebrow">Who I help</p>
            <Heading id="who-title" className={cn('mt-5 text-white', headingLevel === 'h1' ? 'text-h1' : 'text-h2')}>
              {/* Soft hyphen: Chrome will not hyphenate a capitalised word (see lib/softHyphens) */}
              Book{'\u00AD'}keeping that fits <span className="accent">the way you work.</span>
            </Heading>
          </div>
          <p className="text-white/75 lg:pb-1.5">Choose the description that sounds most like you.</p>
        </div>

        <div className="tabs mt-9 lg:mt-12">
          <div
            role="tablist"
            aria-label="Who I help"
            className="tabs-list grid grid-cols-2 gap-2 lg:grid-cols-4 narrow:grid-cols-1"
          >
            {audienceTabs.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={active === i}
                aria-controls={`panel-${t.id}`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={cn(
                  'relative min-h-[3.5rem] rounded-sm border px-4 py-3 text-left text-[0.9375rem] font-medium leading-snug transition-colors duration-250 sm:px-5 sm:py-3.5 sm:text-[1rem]',
                  active === i
                    ? 'border-teal-300 bg-white text-navy'
                    : 'border-white/15 text-white/85 hover:border-white/40 hover:text-white',
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          {audienceTabs.map((t, i) => (
            <div
              key={t.id}
              role="tabpanel"
              id={`panel-${t.id}`}
              aria-labelledby={`tab-${t.id}`}
              tabIndex={0}
              data-active={active === i || undefined}
              className="tab-panel on-light mt-5 overflow-hidden rounded-md bg-white text-navy focus-visible:outline-offset-4"
            >
              <div className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
                <div className="p-7 sm:p-9 lg:p-10">
                  <p className="tab-nojs-label text-label font-semibold uppercase text-teal-700">{t.label}</p>
                  <PanelHeading className="text-h3">{t.headline}</PanelHeading>
                  <p className="mt-4 max-w-[36rem] text-slate">{t.copy}</p>
                  <ul className="mt-6 space-y-2.5">
                    {t.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <Icon name="check" size={18} className="mt-[3px] text-teal-700" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                    <a href={t.cta.href} className="btn btn-primary">
                      {t.cta.label} <Icon name="arrow" size={18} />
                    </a>
                    <EnquiryLink service={t.enquiryService} location={`who-tabs-${t.id}`} className="arrow-link">
                      Speak to Jackie
                    </EnquiryLink>
                  </div>
                </div>
                {/* On the homepage this repeats the services section just above it, so phones skip it there;
                    the panel's own button leads to the audience page, which lists these services */}
                <div
                  className={cn(
                    'flex flex-col justify-between gap-7 border-t border-line bg-ivory p-7 sm:p-9 lg:border-l lg:border-t-0',
                    headingLevel !== 'h1' && 'max-sm:hidden',
                  )}
                >
                  <Illustration name={t.illustration} className="mx-auto hidden max-w-[12.5rem] sm:block" />
                  <div>
                    <p className="mb-3 text-label font-semibold uppercase text-slate-500">Services that may help</p>
                    <ul className="divide-y divide-line border-y border-line">
                      {t.services.map((slug) => (
                        <li key={slug}>
                          <a href={`/services/${slug}/`} className="group flex items-center gap-3 py-3 text-[0.96875rem] font-medium hover:text-teal-700">
                            <ServiceGlyph slug={slug} className="h-6 w-6 narrow:hidden" />
                            <span className="flex-1">{serviceBySlug[slug].name}</span>
                            <Icon name="arrow" size={16} className="text-slate-500 group-hover:text-teal-700" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
