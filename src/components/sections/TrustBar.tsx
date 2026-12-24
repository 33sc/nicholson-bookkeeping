import { features } from '@/config/site'
import { trustMarks, experience, reviewSummary } from '@/content/trust'
import { cn } from '@/lib/cn'

/**
 * Verified proof points: a review rating, an experience statement and
 * qualification / membership / software marks. Everything comes from
 * config/business.ts (via content/trust.ts) and each kind has its own
 * switch in business.ts → publish.
 * With nothing verified (as now) this renders nothing at all: no empty
 * row, no placeholder.
 */
function hasTrustItems() {
  return Boolean(
    (features.reviewSummary && reviewSummary) ||
      (features.experience && experience) ||
      (features.credentials && trustMarks.length),
  )
}

export function TrustBar({ dark = false, className }: { dark?: boolean; className?: string }) {
  if (!hasTrustItems()) return null
  const review = features.reviewSummary ? reviewSummary : null
  const exp = features.experience ? experience : null
  const marks = features.credentials ? trustMarks : []
  const muted = dark ? 'text-white/70' : 'text-slate'
  const strong = dark ? 'text-white' : 'text-navy'

  return (
    <div className={cn('flex flex-wrap items-center gap-x-10 gap-y-5', className)} data-trust-bar="">
      {review ? (
        <a href={review.url} rel="noopener" className={cn('group flex items-center gap-3 text-[0.9375rem]', muted)}>
          <span aria-hidden="true" className="tracking-[0.12em] text-teal-300">
            {'★★★★★'.slice(0, Math.round(review.rating))}
          </span>
          <span>
            <span className={cn('font-semibold', strong)}>
              {review.rating.toFixed(1)} out of 5
            </span>{' '}
            from {review.count} {review.source} reviews
          </span>
        </a>
      ) : null}
      {exp ? <p className={cn('text-[0.9375rem] font-medium', strong)}>{exp}</p> : null}
      {marks.length ? (
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-4" aria-label="Qualifications, memberships and software">
          {marks.map((c) => {
            const mark = c.logo ? (
              <img src={c.logo} alt={c.name} className={cn('h-9 w-auto', dark && 'brightness-0 invert')} loading="lazy" />
            ) : (
              <span className={cn('text-[0.9375rem] font-medium', strong)}>{c.name}</span>
            )
            return (
              <li key={c.name} className="opacity-90 transition-opacity hover:opacity-100">
                {c.url ? (
                  <a href={c.url} rel="noopener">
                    {mark}
                  </a>
                ) : (
                  mark
                )}
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
