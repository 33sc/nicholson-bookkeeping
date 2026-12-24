import { Icon } from '@/components/ui/Icon'
import { Illustration } from '@/components/illustrations'

const questions = ['What best describes you?', 'What would you like help with?', 'How do you keep your records at the moment?', 'How soon would you like support?']

export function FinderIntro() {
  return (
    <section aria-labelledby="finder-intro-title" className="section bg-mint">
      <div className="wrap grid items-center gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
        <div>
          <p className="eyebrow">Support finder</p>
          <h2 id="finder-intro-title" className="mt-5 text-h2">
            Not sure where <span className="accent">to start?</span>
          </h2>
          <p className="mt-6 max-w-measure text-lead text-navy/80">
            Answer four quick questions and I’ll suggest the support that’s likely to suit you. It takes about a
            minute, and nothing is sent to me unless you decide to get in touch.
          </p>
          <a href="/support-finder/" className="btn btn-primary mt-9" data-track="cta_click" data-track-label="finder-intro">
            Start the support finder <Icon name="arrow" size={18} />
          </a>
        </div>
        <div className="reveal relative rounded-md border border-teal/25 bg-white p-7 shadow-soft sm:p-10">
          <ol className="space-y-0">
            {questions.map((q, i) => (
              <li key={q} className="flex items-center gap-5 border-b border-line py-4 last:border-b-0">
                <span className="grid h-9 w-9 flex-none place-items-center rounded-full border border-navy/15 font-serif text-[1.0625rem] text-navy">
                  {i + 1}
                </span>
                <span className="font-medium text-navy">{q}</span>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex items-center gap-5 rounded-sm bg-ivory p-5">
            <Illustration name="route" className="hidden w-24 flex-none sm:block" />
            <p className="text-small text-slate">
              You’ll get a personal summary with suggested services, which you can bring with you if you get in touch.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
