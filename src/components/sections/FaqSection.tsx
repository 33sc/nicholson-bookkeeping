import { faqById, type Faq } from '@/content/faqs'
import { EmailText } from '@/components/ui/EmailText'
import { site } from '@/config/site'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'

export function FaqList({ items, className }: { items: Faq[]; className?: string }) {
  return (
    <div className={cn('border-t border-line', className)}>
      {items.map((f) => (
        <details key={f.id} className="faq-item group" id={`faq-${f.id}`}>
          <summary>
            <span>{f.q}</span>
            <span className="faq-icon" aria-hidden="true" />
          </summary>
          <div className="faq-answer">
            <p>{f.a}</p>
          </div>
        </details>
      ))}
    </div>
  )
}

export function FaqSection({
  ids,
  title,
  intro,
  id = 'faqs',
  showAllLink = true,
  showContact = true,
  className,
}: {
  ids: string[]
  title?: React.ReactNode
  intro?: string
  id?: string
  showAllLink?: boolean
  /** Phone and email in the aside; off where a contact panel is already next to it */
  showContact?: boolean
  className?: string
}) {
  const items = ids.map((i) => faqById[i]).filter(Boolean)
  if (!items.length) return null
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('section bg-white', className)}>
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
          <p className="eyebrow">FAQs</p>
          <h2 id={`${id}-title`} className="mt-5 text-h2">
            {title ?? (
              <>
                Questions people <span className="accent">often ask</span>
              </>
            )}
          </h2>
          <p className="mt-6 max-w-[24rem] text-slate">
            {intro ??
              'No question is too small. If yours isn’t answered here, just ask. I’m always happy to explain.'}
          </p>
          {showContact ? (
          <div className="mt-8 space-y-3 text-[0.96875rem]" data-track-location="faq-aside">
            <a href={site.phone.href} className="flex items-center gap-3 font-medium text-navy hover:text-teal-700">
              <Icon name="phone" size={18} className="text-teal-700" />
              <span className="tabular-nums">{site.phone.display}</span>
            </a>
            <a href={`mailto:${site.email}`} className="flex min-w-0 items-start gap-3 font-medium text-navy hover:text-teal-700">
              <Icon name="mail" size={18} className="mt-[3px] text-teal-700" />
              <span className="min-w-0 [overflow-wrap:anywhere]"><EmailText email={site.email} /></span>
            </a>
          </div>
          ) : null}
          {showAllLink ? (
            <a href="/faqs/" className={cn('arrow-link', showContact ? 'mt-9' : 'mt-7')}>
              See all FAQs <Icon name="arrow" size={16} />
            </a>
          ) : null}
        </div>
        <FaqList items={items} />
      </div>
    </section>
  )
}
