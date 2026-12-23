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
      {/* quarterly calendar */}
      <rect x="4.5" y="7" width="23" height="20.5" rx="1.5" />
      <path d="M10.5 4.5v5M21.5 4.5v5M4.5 12.5h23M16 12.5v15M4.5 20h23" />
      <path d="m19 24 1.8 1.8 3.6-3.9" stroke={T} />
    </>
  ),
  payroll: (
    <>
      {/* payslip */}
      <rect x="6" y="4.5" width="20" height="23" rx="1.5" />
      <circle cx="12" cy="10.5" r="2.4" />
      <path d="M8.6 17c.7-2 1.9-3 3.4-3s2.7 1 3.4 3M18.5 9.5h4M18.5 13h4" />
      <path d="M10 22h12" stroke={T} strokeWidth={2} />
    </>
  ),
  'cis-support': (
    <>
      {/* hard hat, side-on with a peak */}
      <path d="M4.5 20.5c0-6 3.9-10 9-10s9 4 9 10" />
      <path d="M2.5 20.5h20c3.6 0 6.2.9 7 3.5h-27z" />
      <path d="M13.5 10.5v6.5M9.6 12.6l1.4 4.4" stroke={T} />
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
