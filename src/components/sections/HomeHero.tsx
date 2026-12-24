import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { Icon } from '@/components/ui/Icon'
import { Swoosh } from '@/components/brand/Brand'
import { site } from '@/config/site'
import { TrustBar } from '@/components/sections/TrustBar'

/**
 * Portrait art direction: the photograph runs full height and bleeds off the
 * right edge of the page. Its lower edge is cut by the logo's rising swoosh,
 * and a teal swoosh traces the cut. The caption sits in the carved space.
 * CSS masks keep the <img> a normal responsive image (srcset, alt, fast LCP).
 */
// Masks live in index.css (.hero-photo) so mobile and desktop can use different cuts.

/** Short on purpose so the three sit on one balanced row from tablet up. */
const reassurances = ['Personal support', 'Plain-English advice', 'No judgement']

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
        {/* Phones: tighter rhythm so Jackie's photograph arrives on the first screen.
            Desktop keeps its original spacing (the reassurances return under the buttons via grid placement). */}
        <div className="hero-copy pb-9 pt-7 sm:pb-12 sm:pt-14 lg:col-start-1 lg:row-start-1 lg:pb-0 lg:pt-20">
          <p className="eyebrow">Independent bookkeeping &amp; tax support</p>
          <h1 id="hero-title" className="hero-title mt-4 text-display text-white sm:mt-7">
            <span className="block">Your books in order.</span>
            <span className="accent block">Your time back.</span>
          </h1>
          <p className="mt-5 max-w-[34rem] text-lead text-white/80 sm:mt-8">
            I’m Jackie Nicholson. I help sole traders and small businesses stay on top of their bookkeeping, tax
            returns and payroll, with personal support and straightforward explanations.
          </p>
          <div className="mt-7 flex flex-col gap-3 xs:flex-row xs:flex-wrap sm:mt-10 sm:gap-4 max-lg:[&>.btn]:flex-auto lg:[&>.btn]:flex-none">
            <EnquiryLink location="hero" className="btn btn-accent">
              Speak to Jackie <Icon name="arrow" size={18} />
            </EnquiryLink>
            <a href="/services/" className="btn btn-ghost-light" data-track="cta_click" data-track-label="explore-services">
              Explore services
            </a>
          </div>
        </div>

        {/* Phones: full bleed. Tablets: offset right so the face isn't oversized. Desktop: right column. */}
        <figure className="hero-figure relative -mx-gutter h-[min(122vw,36rem)] sm:ml-[16%] sm:h-[34rem] md:ml-[24%] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:h-auto">
          <div className="absolute inset-0 lg:bottom-0 lg:left-8 lg:top-14 lg:[right:calc(-1*var(--bleed))] xl:left-14">
            {/* The `sizes` below must match the homepage preload in scripts/prerender.mjs exactly,
                or phones download a second, unused copy of the photo before this one. */}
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
                className="hero-photo absolute inset-0 h-full w-full object-cover object-top"
              />
            </picture>
            {/* Tapered teal swoosh tracing the cut, rising past the frame */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible lg:hidden" aria-hidden="true">
              <path d="M-6 92C38 88 74 70 106 40C76 73 40 94 -6 95Z" fill="#2AA79B" className="hero-swoosh" />
            </svg>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block" aria-hidden="true">
              <path d="M-6 98.5C40 93 76 72 106 45C78 76.5 42 97.5 -6 101.5Z" fill="#2AA79B" className="hero-swoosh" />
            </svg>
          </div>
          <figcaption className="absolute bottom-5 right-gutter text-right sm:bottom-7 lg:bottom-6 lg:right-0">
            <span className="block font-serif text-[1.1875rem] leading-tight text-white sm:text-[1.3125rem]">{site.owner}</span>
            <span className="mt-1.5 block text-label font-semibold uppercase text-teal-300">{site.ownerRole}</span>
          </figcaption>
        </figure>

        {/* The reassurances (old #why-us anchor). Phones and tablets: one compact row beneath the
            photograph. Desktop: under the buttons, exactly where they were. */}
        <div id="why-us" className="pb-10 pt-6 sm:pb-12 sm:pt-8 lg:col-start-1 lg:row-start-2 lg:mt-12 lg:border-t lg:border-white/[0.12] lg:pb-20 lg:pt-7 xl:pb-24">
          <ul aria-label="Why work with me" className="flex flex-wrap gap-x-6 gap-y-2.5 text-[0.96875rem] text-white/85 sm:gap-x-9 lg:flex-col lg:flex-nowrap lg:gap-3 xl:flex-row xl:gap-x-9">
            {reassurances.map((r) => (
              <li key={r} className="flex items-center gap-2.5 lg:whitespace-nowrap">
                <Icon name="check" size={18} className="flex-none text-teal-300" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
          <TrustBar dark className="mt-7" />
        </div>
      </div>
    </section>
  )
}
