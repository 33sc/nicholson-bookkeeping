/**
 * Compact bespoke glyphs for each service (menus, lists, the finder).
 * 32px grid, 1.5px navy line, single teal accent.
 */
import type { ServiceSlug } from '@/content/services'
import { cn } from '@/lib/cn'

const T = '#2AA79B'

const glyphs: Record<ServiceSlug, React.ReactNode> = {
  bookkeeping: (
    <>
      <path d="M4 8.5c4-1.3 8-1.3 12 .4v16c-4-1.7-8-1.7-12-.4z" />
      <path d="M16 8.9c4-1.7 8-1.7 12-.4v16c-4-1.3-8-1.3-12 .4z" />
      <path d="m19.5 15.5 2 2 4-4.5" stroke={T} />
    </>
  ),
  'self-assessment': (
    <>
      <rect x="7" y="4.5" width="18" height="23" rx="1.5" />
      <path d="M11 10h10M11 14h7" />
      <path d="m11.5 20.5 2.2 2.2 5.3-5.7" stroke={T} />
    </>
  ),
  'vat-returns': (
    <>
      <circle cx="16" cy="16" r="11" />
      <path d="M16 5v22M5 16h22" />
      <path d="M16 5a11 11 0 0 1 11 11" stroke={T} strokeWidth={2.2} />
    </>
  ),
  payroll: (
    <>
      <rect x="4.5" y="9" width="23" height="15.5" rx="1.5" />
      <path d="m4.5 10 11.5 8 11.5-8" />
      <path d="M10 5h12" stroke={T} />
    </>
  ),
  'cis-support': (
    <>
      <path d="M6 21a10 9 0 0 1 20 0z" />
      <path d="M4 21h24v3.5H4z" />
      <path d="M13.5 12.5V9.2M18.5 12.5V9.2" stroke={T} />
    </>
  ),
  'catch-up-bookkeeping': (
    <>
      <rect x="11" y="6" width="15" height="11" rx="1" />
      <rect x="8" y="9.5" width="15" height="11" rx="1" />
      <path d="M5 26c5 1.5 11 .5 16-5" stroke={T} />
      <path d="m18.5 20.3 2.7.6-.3 2.8" stroke={T} />
    </>
  ),
}

export function ServiceGlyph({ slug, className }: { slug: ServiceSlug; className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('flex-none', className)}
      aria-hidden="true"
    >
      {glyphs[slug]}
    </svg>
  )
}
