import { WhoIHelpTabs } from '@/components/sections/WhoIHelpTabs'
import { CtaBand } from '@/components/sections/CtaBand'
import { audiencePages } from '@/content/audiences'
import { Illustration } from '@/components/illustrations'
import { Icon } from '@/components/ui/Icon'

const extra = {
  slug: 'individuals',
  label: 'Individuals',
  title: 'Need help with your Self Assessment tax return?',
  intro: 'You don’t need to run a business to need a hand. If you have to complete a Self Assessment tax return, I can prepare and file it for you.',
  href: '/services/self-assessment/',
  illustration: 'taxReturn' as const,
}

export default function WhoIHelp() {
  const cards = [
    ...audiencePages.map((a) => ({
      slug: a.slug,
      label: a.label,
      title: a.title,
      intro: a.summary,
      href: `/who-i-help/${a.slug}/`,
      illustration: a.illustration,
    })),
    extra,
  ]
  return (
    <>
      <WhoIHelpTabs headingLevel="h1" />
      <section aria-labelledby="audiences-title" className="section bg-ivory">
        <div className="wrap">
          <h2 id="audiences-title" className="text-h2">
            Find out more about <span className="accent">how I can help</span>
          </h2>
          <ul className="mt-12 border-t border-navy/15">
            {cards.map((c) => (
              <li key={c.slug} className="reveal border-b border-navy/15">
                <a href={c.href} className="group grid items-center gap-x-10 gap-y-5 py-9 md:grid-cols-[12rem_minmax(0,1fr)_auto]">
                  <Illustration name={c.illustration} className="hidden w-40 md:block" />
                  <span>
                    <span className="text-label font-semibold uppercase text-teal-700">{c.label}</span>
                    <span className="mt-2 block font-serif text-h3 text-navy transition-colors group-hover:text-teal-700">{c.title}</span>
                    <span className="mt-3 block max-w-[40rem] text-slate">{c.intro}</span>
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-navy/15 text-navy transition-all duration-400 group-hover:border-teal-700 group-hover:bg-teal-700 group-hover:text-white">
                    <Icon name="arrow" size={18} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand
        location="who-cta"
        text="Sole trader, growing business or out on site, tell me a little about your work and I’ll suggest where to start."
        title={
          <>
            Whatever kind of work you do, <span className="accent">let’s talk.</span>
          </>
        }
      />
    </>
  )
}
