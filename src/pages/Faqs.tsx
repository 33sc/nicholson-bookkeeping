import { PageHero } from '@/components/sections/PageHero'
import { FaqList } from '@/components/sections/FaqSection'
import { CtaBand } from '@/components/sections/CtaBand'
import { faqs, faqGroups } from '@/content/faqs'
import { site } from '@/config/site'
import { Icon } from '@/components/ui/Icon'

export default function Faqs() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title={
          <>
            Questions people <span className="accent">often ask</span>
          </>
        }
        intro="Straightforward answers about bookkeeping, tax returns and getting started. If your question isn’t here, just ask."
      />
      <section aria-label="Frequently asked questions" className="section bg-white">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
            <p className="text-label font-semibold uppercase text-slate-500">Topics</p>
            <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-0">
              {faqGroups.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="block rounded-sm border border-line px-4 py-2.5 text-[0.96875rem] font-medium text-navy hover:border-teal-700 hover:text-teal-700 lg:rounded-none lg:border-0 lg:border-b lg:px-0 lg:py-3.5">
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-10 hidden rounded-md bg-mint p-6 lg:block" data-track-location="faq-aside">
              <p className="font-serif text-[1.375rem] leading-snug text-navy">Still have a question?</p>
              <a href={site.phone.href} className="mt-4 flex items-center gap-3 font-medium text-navy hover:text-teal-700">
                <Icon name="phone" size={18} className="text-teal-700" /> <span className="tabular-nums">{site.phone.display}</span>
              </a>
              <a href="/contact/" className="arrow-link mt-3">
                Send a message <Icon name="arrow" size={16} />
              </a>
            </div>
          </nav>
          <div className="space-y-16">
            {faqGroups.map((g) => {
              const items = faqs.filter((f) => f.group === g.id)
              if (!items.length) return null
              return (
                <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-[calc(var(--header-h)+2rem)]">
                  <h2 id={`${g.id}-title`} className="mb-6 text-h3">
                    {g.title}
                  </h2>
                  <FaqList items={items} />
                </section>
              )
            })}
          </div>
        </div>
      </section>
      <CtaBand
        location="faq-cta"
        text="Send me your question, however small, and I’ll answer it personally."
        title={
          <>
            Can’t see your question? <span className="accent">Just ask.</span>
          </>
        }
      />
    </>
  )
}
