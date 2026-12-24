import type { ReactNode } from 'react'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { cn } from '@/lib/cn'
import { softHyphens } from '@/lib/softHyphens'

/** Inner-page hero. Light (ivory) by default; `dark` for navy pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  aside,
  actions,
  dark = false,
  className,
  children,
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  aside?: ReactNode
  actions?: ReactNode
  dark?: boolean
  className?: string
  children?: ReactNode
}) {
  return (
    <section
      id="top"
      aria-labelledby="page-title"
      className={cn(
        'relative overflow-hidden',
        dark ? 'on-dark bg-navy text-white' : 'border-b border-line bg-ivory',
        className,
      )}
    >
      <svg
        viewBox="0 0 1200 300"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={cn('pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full', dark ? 'text-white/[0.07]' : 'text-teal/25')}
        fill="none"
      >
        <path d="M0 280C300 320 760 290 1200 40" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke" pathLength={1} className="draw" />
      </svg>
      <div className="wrap relative pb-16 pt-8 sm:pb-20 lg:pb-24 lg:pt-10">
        <Breadcrumbs dark={dark} />
        <div className={cn('mt-10 grid gap-x-16 gap-y-12 lg:mt-14', !!aside && 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center')}>
          <div>
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1 id="page-title" className={cn('text-h1', eyebrow && 'mt-5', dark && 'text-white')}>
              {softHyphens(title)}
            </h1>
            {intro ? (
              <div className={cn('mt-6 max-w-[38rem] text-lead', dark ? 'text-white/80' : 'text-slate')}>{intro}</div>
            ) : null}
            {actions ? <div className="mt-9 flex flex-col gap-3 xs:flex-row xs:flex-wrap sm:gap-4 max-sm:[&>.btn]:flex-auto">{actions}</div> : null}
          </div>
          {aside ? <div>{aside}</div> : null}
        </div>
        {children}
      </div>
    </section>
  )
}
