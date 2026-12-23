/**
 * Original illustration family.
 * One visual language: 1.75px navy line work, white paper, soft mint fills,
 * teal accents, and the logo's rising swoosh as a recurring signature.
 * No figures, numbers or data are shown (nothing that could read as real
 * client information or results).
 */
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

const N = '#10243D'
const T = '#2AA79B'
const M = '#E5F4F1'
const W = '#FFFFFF'
const L = 'rgba(16,36,61,0.24)'

export type IllustrationKey =
  | 'ledger'
  | 'taxReturn'
  | 'quarters'
  | 'payslip'
  | 'construction'
  | 'catchUp'
  | 'receipts'
  | 'route'

const receipt = (w = 46, h = 64) => {
  const seg = w / 8
  let d = `M0 0h${w}v${h - 6}`
  for (let i = 0; i < 8; i++) d += i % 2 === 0 ? `l-${seg} 6` : `l-${seg} -6`
  return d + 'Z'
}

/** Rising swoosh signature used at the base of every illustration. */
function Signature({ d = 'M18 166C82 178 168 168 226 112', draw }: { d?: string; draw?: boolean }) {
  return (
    <path
      d={d}
      stroke={T}
      strokeWidth={2.5}
      pathLength={1}
      className={draw ? 'draw-on-view' : undefined}
      style={draw ? ({ '--d': '200ms' } as React.CSSProperties) : undefined}
    />
  )
}

const art: Record<IllustrationKey, (draw: boolean) => ReactNode> = {
  ledger: (draw) => (
    <>
      <Signature draw={draw} />
      <path d="M30 44c30-8 60-8 88 2v104c-28-10-58-10-88-2z" fill={W} />
      <path d="M122 46c28-10 58-10 88-2v104c-30-8-60-8-88 2z" fill={W} />
      <path d="M120 46v106" />
      <rect x="42" y="58" width="34" height="6" rx="1" fill={M} stroke="none" />
      {[76, 90, 104, 118].map((y) => (
        <path key={y} d={`M42 ${y}h62`} stroke={L} />
      ))}
      {[64, 82, 100, 118].map((y) => (
        <g key={y}>
          <path d={`M134 ${y}h34`} stroke={L} />
          <path d={`M182 ${y - 2}l4 4 8-8.5`} stroke={T} strokeWidth={2.2} />
        </g>
      ))}
    </>
  ),
  taxReturn: (draw) => (
    <>
      <Signature draw={draw} d="M20 168C90 176 170 162 224 104" />
      <rect x="58" y="30" width="104" height="132" rx="3" fill={W} />
      <rect x="72" y="46" width="46" height="8" rx="1" fill={M} stroke="none" />
      {[68, 82, 96].map((y, i) => (
        <path key={y} d={`M72 ${y}h${i === 2 ? 52 : 76}`} stroke={L} />
      ))}
      {[116, 136].map((y) => (
        <g key={y}>
          <rect x="72" y={y - 6} width="11" height="11" rx="1.5" fill={W} />
          <path d={`M74.5 ${y}l2.6 2.6 5.6-6.4`} stroke={T} strokeWidth={2} />
          <path d={`M92 ${y}h50`} stroke={L} />
        </g>
      ))}
      <rect x="140" y="20" width="58" height="54" rx="3" fill={W} />
      <path d="M140 34h58" />
      <rect x="140.9" y="20.9" width="56.2" height="12.2" rx="2.2" fill={M} stroke="none" />
      <path d="M154 14v12M184 14v12" />
      {[0, 1, 2].map((c) =>
        [0, 1].map((r) => (
          <circle
            key={`${c}${r}`}
            cx={155 + c * 14}
            cy={48 + r * 13}
            r={c === 2 && r === 1 ? 4.5 : 2}
            fill={c === 2 && r === 1 ? 'none' : L}
            stroke={c === 2 && r === 1 ? T : 'none'}
            strokeWidth={2}
          />
        )),
      )}
    </>
  ),
  quarters: (draw) => (
    <>
      <Signature draw={draw} />
      <rect x="30" y="102" width="46" height="58" rx="2" fill={W} />
      {[118, 130, 142].map((y) => (
        <path key={y} d={`M40 ${y}h26`} stroke={L} />
      ))}
      <circle cx="132" cy="86" r="56" fill={W} />
      <path d="M132 86V30a56 56 0 0 1 56 56z" fill={M} stroke="none" />
      <path d="M132 30a56 56 0 0 1 56 56" stroke={T} strokeWidth={3} />
      <path d="M132 30v112M76 86h112" stroke={L} />
      <circle cx="132" cy="86" r="56" />
      <path d="m151 69 5 5 10-11" stroke={T} strokeWidth={2.2} />
    </>
  ),
  payslip: (draw) => (
    <>
      <Signature draw={draw} />
      <rect x="70" y="26" width="100" height="92" rx="2" fill={W} />
      <rect x="70.9" y="26.9" width="98.2" height="12" rx="1.2" fill={M} stroke="none" />
      <path d="M70 39h100" />
      {[56, 68, 80].map((y, i) => (
        <path key={y} d={`M82 ${y}h${i === 1 ? 54 : 76}`} stroke={L} />
      ))}
      <path d="M128 96h30" stroke={T} strokeWidth={2.5} />
      <path d="M48 86h144v72a3 3 0 0 1-3 3H51a3 3 0 0 1-3-3z" fill={W} />
      <path d="m48 88 72 44 72-44" />
      <path d="m48 158 50-34M192 158l-50-34" stroke={L} />
    </>
  ),
  construction: (draw) => (
    <>
      <Signature draw={draw} d="M16 166C70 178 150 170 220 116" />
      <rect x="54" y="38" width="100" height="124" rx="4" fill={W} />
      <rect x="84" y="30" width="40" height="15" rx="3" fill={M} />
      {[66, 86, 106, 126].map((y, i) => (
        <g key={y}>
          {i < 3 ? (
            <path d={`M68 ${y - 1}l3.5 3.5 7-8`} stroke={T} strokeWidth={2.2} />
          ) : (
            <rect x="67" y={y - 6} width="11" height="11" rx="1.5" />
          )}
          <path d={`M88 ${y}h${i % 2 ? 40 : 52}`} stroke={L} />
        </g>
      ))}
      {/* hard hat, side-on with a peak */}
      <path d="M138 150c0-22 14-36 32-36s32 14 32 36z" fill={M} />
      <path d="M130 150h70c12 0 21 3 24 10h-94z" fill={W} />
      <path d="M170 114v30M156 119l4 25" stroke={T} strokeWidth={2} />
    </>
  ),
  catchUp: (draw) => (
    <>
      <path d="M52 150C92 172 146 160 180 112" stroke={T} strokeWidth={2.5} pathLength={1} className={draw ? 'draw-on-view' : undefined} />
      <path d="m170 114 10-2 1 10" stroke={T} strokeWidth={2.5} />
      <g transform="translate(26 44) rotate(-14 23 32)">
        <path d={receipt()} fill={W} />
        <path d="M9 14h22M9 24h28M9 34h16" stroke={L} />
      </g>
      <g transform="translate(58 30) rotate(9 23 32)">
        <path d={receipt()} fill={W} />
        <path d="M9 14h26M9 24h18M9 34h24" stroke={L} />
      </g>
      <g transform="translate(40 80) rotate(-3 23 32)">
        <path d={receipt(42, 50)} fill={W} />
        <path d="M9 14h20M9 24h24" stroke={L} />
      </g>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={158 - i * 4} y={56 + i * 8} width="56" height="40" rx="2" fill={i === 2 ? M : W} />
      ))}
      <path d="m168 82 5 5 10-11" stroke={T} strokeWidth={2.2} />
    </>
  ),
  receipts: (draw) => (
    <>
      <Signature draw={draw} d="M14 164C80 176 170 166 228 108" />
      <g transform="translate(44 40) rotate(-10 23 32)">
        <path d={receipt()} fill={W} />
        <path d="M9 14h24M9 24h18M9 34h26" stroke={L} />
      </g>
      <g transform="translate(96 26) rotate(6 23 32)">
        <path d={receipt(46, 72)} fill={W} />
        <path d="M9 14h28M9 24h20M9 34h24M9 44h14" stroke={L} />
      </g>
      <g transform="translate(142 52) rotate(14 23 32)">
        <path d={receipt()} fill={W} />
        <path d="M9 14h22M9 24h28" stroke={L} />
      </g>
      <g transform="translate(76 86) rotate(-4 26 20)">
        <rect width="62" height="44" rx="2" fill={M} />
        <path d="M10 14h30M10 24h20" stroke={L} />
      </g>
      <path d="M120 22c0-6 8-6 8 0v22c0 4-5 4-5 0V26" stroke={T} strokeWidth={2} />
    </>
  ),
  route: (draw) => (
    <>
      <path
        d="M24 150C80 168 150 150 210 50"
        stroke={T}
        strokeWidth={2.5}
        pathLength={1}
        className={draw ? 'draw-on-view' : undefined}
      />
      {[
        [24, 150],
        [92, 156],
        [150, 128],
        [188, 88],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="11" fill={W} />
          <circle cx={x} cy={y} r="3" fill={N} stroke="none" />
        </g>
      ))}
      <circle cx="210" cy="50" r="16" fill={M} />
      <path d="m203 50 5 5 10-11" stroke={T} strokeWidth={2.4} />
    </>
  ),
}

export function Illustration({
  name,
  className,
  title,
  draw = false,
}: {
  name: IllustrationKey
  className?: string
  /** Accessible name; omit for decorative use */
  title?: string
  /** Draw the swoosh when scrolled into view */
  draw?: boolean
}) {
  return (
    <svg
      viewBox="0 0 240 180"
      fill="none"
      stroke={N}
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('h-auto', /(^|\s)w-/.test(className ?? '') ? '' : 'w-full', className)}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      {art[name](draw)}
    </svg>
  )
}
