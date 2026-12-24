import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { Icon } from '@/components/ui/Icon'
import { site } from '@/config/site'
import type { ServiceSlug } from '@/content/services'

export function CtaBand({
  title,
  text = 'You don’t need to have everything organised before getting in touch. Tell me a little about what you need and we’ll take it from there.',
  service,
  label = 'Speak to Jackie',
  location = 'cta-band',
}: {
  title: React.ReactNode
  text?: string
  service?: ServiceSlug | null
  label?: string
  location?: string
}) {
  return (
    <section aria-labelledby={`${location}-title`} className="on-dark relative overflow-hidden bg-navy text-white" data-track-location={location}>
      <svg viewBox="0 0 400 200" aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-24 w-[36rem] text-white/[0.04]" fill="currentColor">
        <path d="M4 124C46 186 182 206 396 4C206 172 70 174 4 124Z" />
      </svg>
      <div className="wrap relative grid gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:py-24">
        <div>
          <h2 id={`${location}-title`} className="text-h2 text-white">
            {title}
          </h2>
          <p className="mt-6 max-w-measure text-lead text-white/75">{text}</p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row lg:flex-col xl:flex-row xl:justify-end">
          <EnquiryLink service={service} location={location} className="btn btn-accent">
            {label} <Icon name="arrow" size={18} />
          </EnquiryLink>
          <a href={site.phone.href} className="btn btn-ghost-light tabular-nums">
            <Icon name="phone" size={18} className="text-teal-300" /> {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  )
}
