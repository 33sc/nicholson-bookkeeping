import { site } from '@/config/site'
import { Icon } from '@/components/ui/Icon'

/** Portrait crop in an arched window: a different treatment from the hero. */
export function JackiePortrait({ className, eager = false }: { className?: string; eager?: boolean }) {
  return (
    <div className={className}>
      <div className="relative">
        <svg viewBox="0 0 300 380" aria-hidden="true" className="pointer-events-none absolute -inset-x-6 -top-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] overflow-visible text-teal" fill="none">
          <path d="M8 380V150C8 72 72 8 150 8s142 64 142 142" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke" pathLength={1} className="draw-on-view" />
        </svg>
        <picture>
          <source type="image/avif" srcSet="/images/jackie-arch-360.avif 360w, /images/jackie-arch-600.avif 600w" sizes="(min-width: 1024px) 22rem, min(80vw, 21rem)" />
          <img
            src="/images/jackie-arch-600.webp"
            srcSet="/images/jackie-arch-360.webp 360w, /images/jackie-arch-600.webp 600w"
            sizes="(min-width: 1024px) 22rem, min(80vw, 21rem)"
            width={600}
            height={760}
            alt="Jackie Nicholson, founder of Nicholson Bookkeeping Solutions"
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : undefined}
            decoding={eager ? 'sync' : 'async'}
            className="aspect-[300/380] w-full rounded-t-full object-cover object-top"
          />
        </picture>
      </div>
    </div>
  )
}

export function MeetJackie() {
  return (
    <section id="about" aria-labelledby="meet-title" className="section relative overflow-hidden bg-white">
      <div className="wrap grid items-center gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        <JackiePortrait className="reveal mx-auto w-full max-w-[19rem] px-6 sm:max-w-[22rem] lg:mx-0 lg:max-w-none lg:px-0" />

        <div className="reveal">
          <p className="eyebrow">Meet your bookkeeper</p>
          <h2 id="meet-title" className="mt-5 text-h2">
            Hi, I’m <span className="accent">Jackie.</span>
          </h2>
          <div className="prose-nbs mt-8 max-w-prose">
            <p className="!text-lead !text-navy">
              I believe you should feel comfortable asking questions about your finances, however small they might
              seem.
            </p>
            <p>
              I work with individuals, sole traders and small businesses who want someone dependable to look after
              their books and explain things clearly.
            </p>
            <p>
              When you work with Nicholson Bookkeeping Solutions, you’ll deal directly with me. I’ll take the time to
              understand your business, how you work and where you need the most support.
            </p>
            <p>
              And if your paperwork has got a little out of hand, please don’t worry. That’s exactly what I’m here to
              help with.
            </p>
          </div>
          <div className="mt-10 flex flex-col gap-8 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p>
              <span className="block font-serif text-[1.5rem] leading-tight text-navy">{site.owner}</span>
              <span className="mt-1 block text-label font-semibold uppercase text-teal-700">{site.ownerRole}</span>
            </p>
            <a href="/about/" className="btn btn-ghost self-start sm:self-auto">
              Get to know me <Icon name="arrow" size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
