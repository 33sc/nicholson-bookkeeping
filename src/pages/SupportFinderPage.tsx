import { PageHero } from '@/components/sections/PageHero'
import { SupportFinder } from '@/components/finder/SupportFinder'
import { Icon } from '@/components/ui/Icon'
import { site } from '@/config/site'

export default function SupportFinderPage() {
  return (
    <>
      <PageHero
        dark
        eyebrow="Support finder"
        title={
          <>
            Find the right support <span className="accent">in about a minute.</span>
          </>
        }
        intro="Answer four quick questions and you’ll get a personal summary of the services that are likely to suit you."
        className="pb-40 sm:pb-44 lg:pb-48"
      >
        <ul className="mt-10 flex flex-col gap-3 text-[0.9375rem] text-white/75 sm:flex-row sm:gap-8">
          {['No email address needed', 'Nothing is sent to me', 'Change your answers at any time'].map((t) => (
            <li key={t} className="flex items-center gap-2.5">
              <Icon name="check" size={18} className="text-teal-300" /> {t}
            </li>
          ))}
        </ul>
      </PageHero>

      <section aria-label="Questions" className="relative flow-root bg-ivory pb-20 sm:pb-24 lg:pb-32">
        <div className="wrap">
          <div className="relative -mt-32 max-w-[52rem] sm:-mt-36 lg:-mt-40">
            <SupportFinder />
          </div>
          <div className="mt-12 max-w-[52rem] text-slate">
            <p>
              Prefer to talk it through? Call me on{' '}
              <a href={site.phone.href} className="link tabular-nums">
                {site.phone.display}
              </a>{' '}
              or{' '}
              <a href="/contact/" className="link">
                send me a message
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
