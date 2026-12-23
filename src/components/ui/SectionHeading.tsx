import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** Eyebrow + heading + optional intro, with consistent spacing. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  className,
  align = 'left',
  as: Tag = 'h2',
  size = 'h2',
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  id?: string
  className?: string
  align?: 'left' | 'center'
  as?: 'h1' | 'h2' | 'h3'
  size?: 'h1' | 'h2' | 'h3'
}) {
  return (
    <div className={cn(align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow ? <p className={cn('eyebrow mb-5', align === 'center' && 'justify-center')}>{eyebrow}</p> : null}
      <Tag id={id} className={cn(size === 'h1' ? 'text-h1' : size === 'h3' ? 'text-h3' : 'text-h2')}>
        {title}
      </Tag>
      {intro ? (
        <div className={cn('mt-6 max-w-measure text-lead text-slate', align === 'center' && 'mx-auto')}>{intro}</div>
      ) : null}
    </div>
  )
}
