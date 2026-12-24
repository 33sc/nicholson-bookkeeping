import { Icon } from '@/components/ui/Icon'
import { Swoosh } from '@/components/brand/Brand'
import { EnquiryLink } from '@/components/ui/EnquiryLink'

const links = [
  { label: 'Services', href: '/services/' },
  { label: 'Who I help', href: '/who-i-help/' },
  { label: 'About Jackie', href: '/about/' },
  { label: 'FAQs', href: '/faqs/' },
]

export default function NotFound() {
  return (
    <section id="top" aria-labelledby="nf-title" className="on-dark relative overflow-hidden bg-navy text-white">
      <Swoosh className="pointer-events-none absolute -right-40 bottom-0 w-[60rem] max-w-none text-white/[0.04]" />
      <div className="wrap relative py-24 sm:py-32 lg:py-40">
        <p className="eyebrow">Page not found</p>
        <h1 id="nf-title" className="mt-6 max-w-[16ch] text-h1 text-white">
          Sorry, this page <span className="accent">has gone astray.</span>
        </h1>
        <p className="mt-6 max-w-[34rem] text-lead text-white/80">
          It may have moved when the website was updated. These links should help you find what you’re looking for.
        </p>
        <div className="mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap sm:gap-4 max-sm:[&>.btn]:flex-auto">
          <a href="/" className="btn btn-accent">
            Go to the homepage <Icon name="arrow" size={18} />
          </a>
          <EnquiryLink location="404" className="btn btn-ghost-light">
            Speak to Jackie
          </EnquiryLink>
        </div>
        <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/[0.12] pt-8">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="inline-flex items-center gap-2 text-white/85 hover:text-white">
                {l.label} <Icon name="arrow" size={16} className="text-teal-300" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
