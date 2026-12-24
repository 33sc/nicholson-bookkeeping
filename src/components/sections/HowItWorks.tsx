import { processSteps } from '@/content/trust'
import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'

/**
 * Four steps that rise like the bars in the logo. On large screens each
 * step sits a little higher than the last, joined by the rising swoosh.
 */
export function HowItWorks({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className={cn('section relative overflow-hidden bg-ivory', className)}>
      <div className="wrap relative">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 id="how-title" className="mt-5 text-h2">
              Getting started is <span className="accent">simple.</span>
            </h2>
          </div>
          <div className="lg:pb-1.5">
            <p className="max-w-[30rem] text-slate">
              It starts with a friendly conversation about where things are now. We’ll go from there, at a pace that
              suits you.
            </p>
            <EnquiryLink location="how-it-works" className="arrow-link mt-4">
              Start a conversation <Icon name="arrow" size={16} />
            </EnquiryLink>
          </div>
        </div>

        <div className="relative mt-10 lg:mt-14">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 hidden h-[7.5rem] w-full text-teal lg:block" fill="none">
            <path d="M-20 114C320 98 760 56 1220 -6" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" pathLength={1} className="draw-on-view" />
          </svg>
          <ol className="relative grid gap-0 lg:grid-cols-4 lg:items-end lg:gap-8">
            {processSteps.map((s, i) => (
              <li
                key={s.title}
                className="reveal relative grid grid-cols-[3.25rem_1fr] gap-x-5 pb-8 last:pb-0 lg:block lg:pb-[var(--rise)] lg:last:pb-[var(--rise)]"
                style={{ '--d': `${i * 110}ms`, '--rise': `${i * 1.5}rem` } as React.CSSProperties}
              >
                {/* Mobile timeline rule */}
                {i < processSteps.length - 1 ? (
                  <span aria-hidden="true" className="absolute bottom-0 left-[1.625rem] top-14 w-px bg-navy/15 lg:hidden" />
                ) : null}
                <span className="relative z-10 grid h-[3.25rem] w-[3.25rem] place-items-center rounded-full border border-navy/15 bg-white font-serif text-[1.375rem] text-navy lg:mb-5">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className={cn('lg:border-t lg:border-navy/15 lg:pt-5', compact && 'lg:pt-4')}>
                  <h3 className="font-serif text-[1.375rem] leading-snug text-navy">{s.title}</h3>
                  <p className="mt-2 text-[0.96875rem] leading-relaxed text-slate">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

      </div>
    </section>
  )
}
