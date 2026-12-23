/**
 * Small interface icons, drawn on a 20px grid with a 1.5px stroke to sit
 * comfortably next to DM Sans. Decorative by default (aria-hidden).
 */
import type { SVGProps } from 'react'

type IconName =
  | 'arrow'
  | 'arrowUpRight'
  | 'chevronDown'
  | 'phone'
  | 'mail'
  | 'menu'
  | 'close'
  | 'check'
  | 'alert'
  | 'back'
  | 'restart'

const paths: Record<IconName, React.ReactNode> = {
  arrow: <path d="M3.5 10h12.5M11.5 5.5 16 10l-4.5 4.5" />,
  arrowUpRight: <path d="M6 14 14 6M7.5 6H14v6.5" />,
  chevronDown: <path d="m5 7.5 5 5 5-5" />,
  phone: (
    <path d="M6.6 3.2 4.4 3.9a1.6 1.6 0 0 0-1.1 1.7c.6 5.6 5.5 10.5 11.1 11.1a1.6 1.6 0 0 0 1.7-1.1l.7-2.2a1 1 0 0 0-.5-1.2l-2.6-1.3a1 1 0 0 0-1.2.3l-1 1.2a9 9 0 0 1-4.1-4.1l1.2-1a1 1 0 0 0 .3-1.2L7.8 3.7a1 1 0 0 0-1.2-.5Z" />
  ),
  mail: (
    <>
      <rect x="2.75" y="4.25" width="14.5" height="11.5" rx="1.5" />
      <path d="m3.5 5.5 6.5 5 6.5-5" />
    </>
  ),
  menu: <path d="M3 6.5h14M3 13.5h14" />,
  close: <path d="m5 5 10 10M15 5 5 15" />,
  check: <path d="m4.5 10.5 3.5 3.5 7.5-8" />,
  alert: (
    <>
      <circle cx="10" cy="10" r="7.25" />
      <path d="M10 6.5v4.25M10 13.4v.1" />
    </>
  ),
  back: <path d="M16.5 10H4M8.5 5.5 4 10l4.5 4.5" />,
  restart: <path d="M4 10a6 6 0 1 0 1.9-4.4M4 3.5v3.25h3.25" />,
}

export function Icon({
  name,
  size = 20,
  className,
  title,
  ...rest
}: { name: IconName; size?: number; title?: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={['flex-none', name === 'arrow' ? 'arrow' : '', className].filter(Boolean).join(' ')}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  )
}
