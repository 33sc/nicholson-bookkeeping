import { site } from '@/config/site'
import { Icon } from '@/components/ui/Icon'

/**
 * Homepage introduction. The hero already carries Jackie's portrait, so this
 * section is typographic: her own words as a statement, signed with a small
 * crop, beside a short introduction that leads on to the About page.
 */
export function MeetJackie() {
  return (
    <section id="about" aria-labelledby="meet-title" className="section relative overflow-hidden bg-white">
      <div className="wrap grid items-center gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <figure className="reveal relative overflow-hidden rounded-md bg-mint px-7 pb-8 pt-10 sm:px-10 sm:pb-10 sm:pt-12">
          <svg viewBox="0 0 400 200" aria-hidden="true" className="pointer-events-none absolute -right-16 -top-10 w-80 text-teal/15" fill="currentColor">
            <path d="M4 124C46 186 182 206 396 4C206 172 70 174 4 124Z" />
          </svg>
          <span aria-hidden="true" className="relative block font-serif text-[4.5rem] leading-[0.6] text-teal-700">
            “
          </span>
          <blockquote className="relative mt-4">
            <p className="font-serif text-[1.625rem] leading-[1.3] text-navy sm:text-[1.875rem]">
              I believe you should feel comfortable asking questions about your finances,{' '}
              <span className="accent">however small they might seem.</span>
            </p>
          </blockquote>
          <figcaption className="relative mt-8 flex items-center gap-4 border-t border-navy/10 pt-6">
            <picture>
              <source type="image/avif" srcSet="/images/jackie-face-240.avif 1x, /images/jackie-face-480.avif 2x" />
              <img
                src="/images/jackie-face-240.webp"
                srcSet="/images/jackie-face-240.webp 1x, /images/jackie-face-480.webp 2x"
                width={56}
                height={56}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-14 w-14 rounded-full object-cover ring-2 ring-white"
              />
            </picture>
            <span>
              <span className="block font-serif text-[1.25rem] leading-tight text-navy">{site.owner}</span>
              <span className="mt-1 block text-label font-semibold uppercase text-teal-700">{site.ownerRole}</span>
            </span>
          </figcaption>
        </figure>

        <div className="reveal">
          <p className="eyebrow">Meet your bookkeeper</p>
          <h2 id="meet-title" className="mt-5 text-h2">
            Hi, I’m <span className="accent">Jackie.</span>
          </h2>
          <div className="prose-nbs mt-6 max-w-prose">
            <p>
              I work with individuals, sole traders and small businesses who want someone dependable to look after
              their books and explain things clearly. When you work with Nicholson Bookkeeping Solutions, you’ll deal
              directly with me, and I’ll take the time to understand your business and where you need the most
              support.
            </p>
            <p>
              And if your paperwork has got a little out of hand, please don’t worry. That’s exactly what I’m here to
              help with.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="/about/" className="btn btn-ghost">
              Get to know me <Icon name="arrow" size={18} />
            </a>
            <a href="/about/#how-i-work" className="arrow-link">
              How I work <Icon name="arrow" size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
