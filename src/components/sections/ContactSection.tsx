import { EmailText } from '@/components/ui/EmailText'
import { site } from '@/config/site'
import type { ServiceSlug } from '@/content/services'
import { ContactForm } from '@/components/forms/ContactForm'
import { Icon } from '@/components/ui/Icon'
import { Swoosh } from '@/components/brand/Brand'

/** What a visitor can expect after sending a message (matches How it works). */
const nextSteps = [
  'I’ll read your message and reply personally.',
  'We’ll have a quick chat about where things stand.',
  'I’ll explain what I’d suggest, and what’s included, before anything starts.',
]

export function ContactSection({
  headingLevel = 'h2',
  defaultService = null,
  id = 'contact',
  showNextSteps = false,
}: {
  headingLevel?: 'h1' | 'h2'
  defaultService?: ServiceSlug | null
  id?: string
  /** The Contact page shows what happens next; the homepage has How it works just above. */
  showNextSteps?: boolean
}) {
  const Heading = headingLevel
  const SubHeading = headingLevel === 'h1' ? 'h2' : 'h3'
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative overflow-hidden bg-white">
      <div className="lg:mx-auto lg:grid lg:max-w-site lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:px-gutter">
        {/* Navy panel: on large screens ::before extends it to the viewport edge */}
        <div
          className="on-dark relative bg-navy text-white lg:before:absolute lg:before:inset-y-0 lg:before:right-full lg:before:w-[50vw] lg:before:bg-navy lg:before:content-['']"
          data-track-location="contact-panel"
        >
          <Swoosh className="pointer-events-none absolute -bottom-16 -left-24 w-[34rem] max-w-none text-white/[0.04] lg:-left-64" />
          <div className="relative px-gutter py-16 sm:py-20 lg:px-0 lg:py-24 lg:pr-14">
            <p className="eyebrow">Contact</p>
            <Heading
              id={`${id}-title`}
              className={headingLevel === 'h1' ? 'mt-5 text-h1 text-white' : 'mt-5 text-h2 text-white'}
            >
              {/* Separate blocks so each phrase balances on its own (no lone “paperwork”) */}
              <span className="block">Let’s take the paperwork</span>{' '}
              <span className="accent block">off your plate.</span>
            </Heading>
            <p className="mt-6 text-lead text-white/80">
              Whether you’re looking for ongoing bookkeeping support or simply want to ask a question, I’d love to hear
              from you.
            </p>
            <p className="mt-4 text-white/70">You don’t need to have everything organised before getting in touch.</p>

            {showNextSteps ? (
              <div className="mt-10 border-t border-white/[0.12] pt-8">
                <SubHeading className="font-sans text-label font-semibold uppercase text-teal-300">What happens next</SubHeading>
                <ol className="mt-4 space-y-3 text-white/85">
                  {nextSteps.map((step, i) => (
                    <li key={step} className="flex gap-4">
                      <span
                        aria-hidden="true"
                        className="font-serif text-[1.0625rem] leading-[1.6] text-teal-300 tabular-nums"
                      >
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}

            <dl
              className={
                showNextSteps
                  ? 'mt-8 space-y-6 border-t border-white/[0.12] pt-8'
                  : 'mt-10 space-y-6 border-t border-white/[0.12] pt-8'
              }
            >
              <div>
                <dt className="text-label font-semibold uppercase text-teal-300">Call</dt>
                <dd className="mt-2">
                  <a
                    href={site.phone.href}
                    className="inline-flex items-center gap-3 font-serif text-[1.625rem] leading-tight text-white tabular-nums hover:text-teal-300"
                  >
                    <Icon name="phone" size={20} className="text-teal-300" />
                    {site.phone.display}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-label font-semibold uppercase text-teal-300">Email</dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex min-w-0 items-start gap-3 text-[1.0625rem] text-white hover:text-teal-300"
                  >
                    <Icon name="mail" size={20} className="mt-[3px] text-teal-300" />
                    <span className="min-w-0 [overflow-wrap:anywhere]">
                      <EmailText email={site.email} />
                    </span>
                  </a>
                </dd>
              </div>
              {site.openingHours.length ? (
                <div>
                  <dt className="text-label font-semibold uppercase text-teal-300">Hours</dt>
                  <dd className="mt-2 space-y-1 text-white/85">
                    {site.openingHours.map((h) => (
                      <p key={h.days}>
                        {h.days}: {h.hours}
                      </p>
                    ))}
                  </dd>
                </div>
              ) : null}
              {site.workingArrangements ? (
                <div>
                  <dt className="text-label font-semibold uppercase text-teal-300">Working with me</dt>
                  <dd className="mt-2 text-white/85">{site.workingArrangements}</dd>
                </div>
              ) : null}
              {site.responseExpectation ? (
                <div>
                  <dt className="text-label font-semibold uppercase text-teal-300">Replies</dt>
                  <dd className="mt-2 text-white/85">{site.responseExpectation}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>

        <div className="relative print:hidden">
          <div className="px-gutter py-14 sm:py-20 lg:px-0 lg:py-24 lg:pl-14">
            <h2 className="font-serif text-h3 text-navy">Send Jackie a message</h2>
            <p className="mt-3 text-slate">
              Not sure what you need? Just tell me a little about your situation and we can work it out together.
            </p>
            <div className="mt-8">
              <ContactForm defaultService={defaultService} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
