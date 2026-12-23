import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { Icon } from '@/components/ui/Icon'
import { Swoosh } from '@/components/brand/Brand'
import { site } from '@/config/site'

/**
 * Portrait art direction: the photograph runs full height and bleeds off the
 * right edge of the page. Its lower edge is cut by the logo's rising swoosh,
 * and a teal swoosh traces the cut. The caption sits in the carved space.
 * CSS masks keep the <img> a normal responsive image (srcset, alt, fast LCP).
 */
// Masks live in index.css (.hero-photo) so mobile and desktop can use different cuts.

const reassurances = [
  'Personal, one-to-one support',
  'Clear, straightforward communication',
  'No judgement if you’re behind',
]

export function HomeHero() {
  return (
    <section
      id="top"
      className="on-dark relative overflow-hidden bg-navy text-white"
      aria-labelledby="hero-title"
      data-track-location="hero"
    >
      {/* Quiet logo-derived flourish */}
      <Swoosh className="pointer-events-none absolute -left-[22rem] top-[-6rem] w-[64rem] max-w-none text-white/[0.025] lg:-left-64" />

      <div className="wrap relative grid lg:grid-cols-[minmax(0,52fr)_minmax(0,48fr)] lg:gap-x-12 xl:gap-x-16">
        <div className="hero-copy pb-12 pt-10 sm:pt-14 lg:pb-24 lg:pt-20 xl:pb-28">
          <p className="eyebrow">Independent bookkeeping &amp; tax support</p>
          <h1 id="hero-title" className="hero-title mt-6 text-display text-white sm:mt-7">
            <span className="block">Your books in order.</span>
            <span className="accent block">Your time back.</span>
          </h1>
          <p className="mt-7 max-w-[35rem] text-lead text-white/80 sm:mt-8">
            I’m Jackie Nicholson, and I help sole traders and small businesses stay on top of their bookkeeping, tax
            returns and payroll. You’ll always deal directly with me, with everything explained in plain English.
          </p>
          <div className="mt-9 flex flex-col gap-3 xs:flex-row xs:flex-wrap sm:mt-10 sm:gap-4">
            <EnquiryLink location="hero" className="btn btn-accent">
              Speak to Jackie <Icon name="arrow" size={18} />
            </EnquiryLink>
            <a href="/services/" className="btn btn-ghost-light" data-track="cta_click" data-track-label="explore-services">
              Explore services
            </a>
          </div>
          <ul className="mt-11 grid gap-x-6 gap-y-3 border-t border-white/[0.12] pt-7 text-[0.9375rem] text-white/80 sm:grid-cols-3 lg:mt-14 lg:grid-cols-1 xl:grid-cols-3">
            {reassurances.map((r) => (
              <li key={r} className="flex items-start gap-3">
                <Icon name="check" size={18} className="mt-[2px] flex-none text-teal-300" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>

        <figure className="hero-figure relative -mx-gutter h-[min(118vw,36rem)] sm:h-[40rem] lg:mx-0 lg:h-auto">
          <div className="absolute inset-0 lg:bottom-0 lg:left-0 lg:top-10 lg:[right:calc(-1*var(--bleed))]">
            <picture>
              <source
                type="image/avif"
                srcSet="/images/jackie-480.avif 480w, /images/jackie-720.avif 720w, /images/jackie-880.avif 880w"
                sizes="(min-width: 1440px) 720px, (min-width: 1024px) 50vw, 100vw"
              />
              <img
                src="/images/jackie-880.webp"
                srcSet="/images/jackie-480.webp 480w, /images/jackie-720.webp 720w, /images/jackie-880.webp 880w"
                sizes="(min-width: 1440px) 720px, (min-width: 1024px) 50vw, 100vw"
                width={880}
                height={1100}
                alt="Jackie Nicholson smiling in her office, wearing a white shirt and glasses"
                fetchPriority="high"
                decoding="async"
                className="hero-photo absolute inset-0 h-full w-full object-cover object-[50%_18%]"
              />
            </picture>
            {/* Tapered teal swoosh tracing the cut, rising past the frame */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible lg:hidden" aria-hidden="true">
              <path d="M-6 96C38 92 76 76 106 46C78 79 40 98 -6 99Z" fill="#2AA79B" className="hero-swoosh" />
            </svg>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block" aria-hidden="true">
              <path d="M-6 99.5C40 96.5 78 82 106 56C80 85.5 42 101 -6 102.5Z" fill="#2AA79B" className="hero-swoosh" />
            </svg>
          </div>
          <figcaption className="absolute bottom-6 right-gutter text-right sm:bottom-8 lg:bottom-10 lg:right-0">
            <span className="block font-serif text-[1.1875rem] leading-tight text-white sm:text-[1.3125rem]">{site.owner}</span>
            <span className="mt-1.5 block text-label font-semibold uppercase text-teal-300">{site.ownerRole}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
