import { features } from '@/config/site'
import { testimonials, featuredStory, type Testimonial } from '@/content/trust'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'

/**
 * Reviews. Renders NOTHING until genuine, approved testimonials exist in
 * config/business.ts and publish.testimonials is true. No carousel.
 */
export function Testimonials({ service, className }: { service?: string; className?: string }) {
  if (!features.testimonials) return null
  const items = service ? testimonials.filter((t) => t.services?.includes(service)) : testimonials
  if (items.length === 0) return null
  const [lead, ...rest] = items
  const story = featuredStory
  return (
    <section id="reviews" aria-labelledby="reviews-title" className={cn('section bg-ivory', className)}>
      <div className="wrap">
        <SectionHeading id="reviews-title" eyebrow="Reviews" title={<>In my clients’ <span className="accent">words</span></>} />
        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Quote t={lead} large />
          <div className="space-y-10">
            {rest.slice(0, 3).map((t) => (
              <Quote key={t.name + t.quote.slice(0, 12)} t={t} />
            ))}
          </div>
        </div>
        {story ? (
          <article className="mt-16 grid gap-8 rounded-md border border-line bg-white p-8 lg:grid-cols-3 lg:p-12">
            <h3 className="text-h3 lg:col-span-3">{story.title}</h3>
            {(['challenge', 'work', 'outcome'] as const).map((k) => (
              <div key={k}>
                <p className="text-label font-semibold uppercase text-teal-700">
                  {k === 'work' ? 'What we did' : k === 'challenge' ? 'The challenge' : 'The outcome'}
                </p>
                <p className="mt-3 text-slate">{story[k]}</p>
              </div>
            ))}
          </article>
        ) : null}
      </div>
    </section>
  )
}

function Quote({ t, large = false }: { t: Testimonial; large?: boolean }) {
  return (
    <figure className={cn('border-l-2 border-teal pl-6 sm:pl-8', large && 'lg:pr-10')}>
      <blockquote className={cn('font-serif text-navy', large ? 'text-h3' : 'text-[1.25rem] leading-snug')}>
        <p>“{t.quote}”</p>
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-4 text-small text-slate">
        {t.photo ? <img src={t.photo} alt="" className="h-12 w-12 rounded-full object-cover" loading="lazy" /> : null}
        <span>
          <span className="block font-semibold text-navy">{t.name}</span>
          {[t.occupation, t.business].filter(Boolean).join(', ')}
          {t.source ? (
            <span className="block">
              {t.sourceUrl ? (
                <a href={t.sourceUrl} className="link inline-flex items-center gap-1" rel="noopener">
                  {t.source} <Icon name="arrowUpRight" size={14} />
                </a>
              ) : (
                t.source
              )}
            </span>
          ) : null}
        </span>
        {t.logo ? <img src={t.logo} alt="" className="ml-auto h-8 w-auto" loading="lazy" /> : null}
      </figcaption>
    </figure>
  )
}
