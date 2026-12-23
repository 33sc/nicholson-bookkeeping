/**
 * Brand motifs derived from the Nicholson logo:
 *  - the sweeping, upward "swoosh" that crosses the N
 *  - the three ascending bars inside the monogram
 *  - ledger hairlines (see .ledger in index.css)
 * The logo itself is used unaltered (PNG; no vector master was available).
 */
import { cn } from '@/lib/cn'

export function Logo({
  variant = 'navy',
  className,
  eager = false,
}: {
  variant?: 'navy' | 'white'
  className?: string
  eager?: boolean
}) {
  return (
    <img
      src={`/images/logo-${variant}.png`}
      width={480}
      height={105}
      alt="Nicholson Bookkeeping Solutions"
      className={className}
      decoding="async"
      loading={eager ? 'eager' : 'lazy'}
    />
  )
}

/** Tapered crescent, the logo's swoosh. viewBox 400×200. */
export const SWOOSH_PATH =
  'M4 124C46 186 182 206 396 4C206 172 70 174 4 124Z'

/** Centre line of the swoosh, for line-drawing animations. */
export const SWOOSH_LINE = 'M4 124C60 180 190 192 396 4'

export function Swoosh({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 400 200" className={className} aria-hidden={title ? undefined : true} fill="currentColor">
      {title ? <title>{title}</title> : null}
      <path d={SWOOSH_PATH} />
    </svg>
  )
}

/** Three ascending bars — used as a list marker and small brand glyph. */
export function Bars({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={cn('flex-none', className)} aria-hidden="true" fill="currentColor">
      <rect x="1.5" y="9" width="3" height="6" rx="0.5" />
      <rect x="6.5" y="5.5" width="3" height="9.5" rx="0.5" />
      <rect x="11.5" y="1.5" width="3" height="13.5" rx="0.5" />
    </svg>
  )
}

/**
 * A long hairline arc used to join sections and as a quiet background
 * flourish. `draw` animates it in when scrolled into view.
 */
export function Arc({
  className,
  draw = false,
  strokeWidth = 1.25,
}: {
  className?: string
  draw?: boolean
  strokeWidth?: number
}) {
  return (
    <svg viewBox="0 0 1200 300" preserveAspectRatio="none" className={className} aria-hidden="true" fill="none">
      <path
        d="M0 260C260 330 700 300 1200 20"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        className={draw ? 'draw-on-view' : undefined}
      />
    </svg>
  )
}
