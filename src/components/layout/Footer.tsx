import { EmailText } from '@/components/ui/EmailText'
import { site, features, designCredit } from '@/config/site'
import { services } from '@/content/services'
import { audiencePages } from '@/content/audiences'
import { Logo, Swoosh } from '@/components/brand/Brand'
import { Icon } from '@/components/ui/Icon'
import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { useRoute } from '@/lib/route-context'

/** Pages that end without their own call to action get the footer's closing band. */
const CLOSING_BAND_PATHS = ['/privacy-policy/']

export function Footer() {
  const route = useRoute()
  const showClosing = CLOSING_BAND_PATHS.includes(route.path)
  return (
    <footer className="on-dark relative overflow-hidden bg-navy-950 text-white/75" data-track-location="footer">
      <Swoosh className="pointer-events-none absolute -right-40 -top-10 w-[56rem] max-w-none text-white/[0.035]" />

      {/* Print only: one contact line in place of the footer */}
      <p className="hidden text-[10pt] print:block">
        {site.name} · {site.phone.display} · {site.email} · {site.url.replace('https://', '')}
      </p>
      <div className="wrap relative print:hidden">
        {/* Closing statement (only where the page has no call to action of its own) */}
        {showClosing ? (
        <div className="flex flex-col gap-8 border-b border-white/10 py-16 lg:flex-row lg:items-end lg:justify-between lg:py-20">
          <p className="max-w-[16ch] font-serif text-h2 leading-[1.05] text-white">
            Your books in order. <span className="accent">Your time back.</span>
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <EnquiryLink location="footer" className="btn btn-accent">
              Speak to Jackie <Icon name="arrow" size={18} />
            </EnquiryLink>
            <a href={site.phone.href} className="btn btn-ghost-light tabular-nums">
              <Icon name="phone" size={18} className="text-teal-300" /> {site.phone.display}
            </a>
          </div>
        </div>
        ) : null}

        {/* Link columns */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-11 py-14 min-[19em]:grid-cols-2 sm:gap-12 lg:grid-cols-[1.25fr_0.9fr_0.9fr_1.35fr] lg:gap-10">
          <div className="max-w-xs min-[19em]:col-span-2 sm:col-span-1">
            <Logo variant="white" className="h-auto w-[180px]" />
            <p className="mt-6 text-small leading-relaxed text-white/70">
              Independent bookkeeping and tax support from Jackie Nicholson, for individuals, sole traders and small
              businesses. Whatever state your books are in, you’re welcome here.
            </p>
          </div>

          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className="mb-5 font-sans text-label font-semibold uppercase text-teal-300">
              Services
            </h2>
            <ul className="space-y-1 text-small">
              {services.map((s) => (
                <li key={s.slug}>
                  <a href={`/services/${s.slug}/`} className="inline-block py-1 transition-colors hover:text-white">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-practice">
            <h2 id="footer-practice" className="mb-5 font-sans text-label font-semibold uppercase text-teal-300">
              Who I help
            </h2>
            <ul className="space-y-1 text-small">
              <li>
                <a href="/who-i-help/" className="inline-block py-1 transition-colors hover:text-white">
                  Overview
                </a>
              </li>
              {audiencePages.map((a) => (
                <li key={a.slug}>
                  <a href={`/who-i-help/${a.slug}/`} className="inline-block py-1 transition-colors hover:text-white">
                    {a.navLabel}
                  </a>
                </li>
              ))}
              <li>
                <a href="/services/self-assessment/" className="inline-block py-1 transition-colors hover:text-white">
                  Individuals
                </a>
              </li>
            </ul>
            <h2 className="mb-5 mt-9 font-sans text-label font-semibold uppercase text-teal-300">More</h2>
            <ul className="space-y-1 text-small">
              <li>
                <a href="/about/" className="inline-block py-1 transition-colors hover:text-white">
                  About Jackie
                </a>
              </li>
              <li>
                <a href="/support-finder/" className="inline-block py-1 transition-colors hover:text-white">
                  Support finder
                </a>
              </li>
              <li>
                <a href="/faqs/" className="inline-block py-1 transition-colors hover:text-white">
                  FAQs
                </a>
              </li>
            </ul>
          </nav>

          <div className="min-[19em]:col-span-2 sm:col-span-1">
            <h2 className="mb-5 font-sans text-label font-semibold uppercase text-teal-300">Contact</h2>
            <address className="space-y-3 text-small not-italic">
              <p className="text-white">{site.owner}</p>
              <p>
                <a href={site.phone.href} className="inline-flex items-center gap-2.5 tabular-nums transition-colors hover:text-white">
                  <Icon name="phone" size={17} className="text-teal-300" />
                  {site.phone.display}
                </a>
              </p>
              <p>
                <a href={`mailto:${site.email}`} className="inline-flex min-w-0 items-start gap-2.5 transition-colors hover:text-white">
                  <Icon name="mail" size={17} className="mt-[3px] text-teal-300" />
                  <span className="min-w-0 [overflow-wrap:anywhere]"><EmailText email={site.email} /></span>
                </a>
              </p>
              {site.openingHours.map((h) => (
                <p key={h.days}>
                  {h.days}: {h.hours}
                </p>
              ))}
              {site.social.length ? (
                <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-2">
                  {site.social.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} className="link" rel="noopener" target="_blank">
                        {s.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-[0.875rem] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {__BUILD_YEAR__} {site.name}
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li>
              <a href="/privacy-policy/" className="inline-block py-1 transition-colors hover:text-white">
                Privacy policy
              </a>
            </li>
            {features.designCredit ? (
              <li>
                <a href={designCredit.url} className="inline-block py-1 transition-colors hover:text-white">
                  {designCredit.label}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
    </footer>
  )
}
