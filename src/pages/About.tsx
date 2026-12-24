import { PageHero } from '@/components/sections/PageHero'
import { CtaBand } from '@/components/sections/CtaBand'
import { FaqList } from '@/components/sections/FaqSection'
import { commitments, credentials, experience, type Credential } from '@/content/trust'
import { about } from '@/content/about'
import { faqById } from '@/content/faqs'
import { features, site } from '@/config/site'
import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { Icon } from '@/components/ui/Icon'

const ways = [
  ...commitments,
  {
    title: 'Important dates kept in view',
    text: 'VAT, payroll, CIS and tax return dates are carefully managed, so they don’t creep up on you.',
  },
]

const whoLinks = [
  { label: 'Individuals needing a tax return', href: '/services/self-assessment/' },
  { label: 'Sole traders and the self-employed', href: '/who-i-help/sole-traders/' },
  { label: 'Small businesses', href: '/who-i-help/small-businesses/' },
  { label: 'Contractors and subcontractors', href: '/who-i-help/construction/' },
]

const workingFaqs = ['organised', 'behind', 'getting-started'].map((id) => faqById[id]).filter(Boolean)

const credentialGroups: { kind: Credential['kind']; title: string }[] = [
  { kind: 'qualification', title: 'Qualifications' },
  { kind: 'membership', title: 'Memberships' },
  { kind: 'software', title: 'Software' },
  { kind: 'insurance', title: 'Insurance' },
  { kind: 'registration', title: 'Registrations' },
]

export default function About() {
  const story = [
    { id: 'why-started', title: 'Why I started the business', paras: about.whyStarted },
    { id: 'background', title: 'My background', paras: about.background },
  ].filter((s) => s.paras.length)
  const shownCredentials = features.credentials ? credentials : []
  const shownExperience = features.experience ? experience : null

  return (
    <>
      <PageHero
        eyebrow="About Jackie"
        title={
          <>
            The bookkeeper you’ll <span className="accent">actually speak to.</span>
          </>
        }
        intro="I’m Jackie, the person behind Nicholson Bookkeeping Solutions. When you get in touch, I’ll be the one answering your questions and looking after your books."
        actions={
          <EnquiryLink location="about-hero" className="btn btn-primary">
            Speak to Jackie <Icon name="arrow" size={18} />
          </EnquiryLink>
        }
        aside={
          <figure className="mx-auto w-full max-w-[30rem] lg:mr-0">
            <div className="relative pb-5 pr-5">
              <span aria-hidden="true" className="absolute inset-0 left-5 top-5 rounded-md border border-teal" />
              <picture>
                <source type="image/avif" srcSet="/images/jackie-about-640.avif 640w, /images/jackie-about-880.avif 880w" sizes="(min-width: 1024px) 30rem, 90vw" />
                <img
                  src="/images/jackie-about-880.webp"
                  srcSet="/images/jackie-about-640.webp 640w, /images/jackie-about-880.webp 880w"
                  sizes="(min-width: 1024px) 30rem, 90vw"
                  width={880}
                  height={660}
                  alt="Jackie Nicholson in her office"
                  fetchPriority="high"
                  className="relative aspect-[4/3] w-full rounded-md object-cover"
                />
              </picture>
            </div>
            <figcaption className="mt-3 text-small text-slate">
              <span className="font-semibold text-navy">{site.owner}</span> · {site.ownerRole}
              {shownExperience ? <> · {shownExperience}</> : null}
            </figcaption>
          </figure>
        }
      />

      <section aria-labelledby="story-title" className="section bg-white">
        <div className="wrap grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <h2 id="story-title" className="text-h2">
              Bookkeeping with a <span className="accent">personal touch</span>
            </h2>
            <div className="prose-nbs mt-7 max-w-prose">
              <p>
                You might need a single Self Assessment tax return, someone to look after your books all year round,
                or help getting back on track after falling behind. Whatever it is, you’ll deal with me from the first
                conversation onwards, and I’ll explain what I’m doing and why.
              </p>
              <p>
                There’s no such thing as a silly question. I’d much rather you asked than worried, and I’ll always
                talk you through things in plain English.
              </p>
            </div>
            {story.map((s) => (
              <div key={s.id} id={s.id} className="mt-12 border-t border-line pt-10">
                <h3 className="text-h3">{s.title}</h3>
                <div className="prose-nbs mt-5 max-w-prose">
                  {s.paras.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <aside className="lg:pt-24">
            <div className="border-l-2 border-teal pl-7">
              <p className="eyebrow">Why it matters</p>
              <p className="mt-4 font-serif text-h3 text-navy">
                Accurate books aren’t just about compliance. They give you the clarity to make better decisions for your
                business.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section id="how-i-work" aria-labelledby="ways-title" className="section on-dark relative scroll-mt-[var(--header-h)] overflow-hidden bg-navy text-white">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
            <p className="eyebrow">How I work</p>
            <h2 id="ways-title" className="mt-5 text-h2 text-white">
              What you can <span className="accent">count on</span>
            </h2>
            <p className="mt-6 max-w-[24rem] text-lead text-white/75">
              The same approach, whether you need a single tax return or ongoing support.
            </p>
          </div>
          <ol className="border-b border-white/[0.12]">
            {ways.map((w, i) => (
              <li key={w.title} className="reveal grid grid-cols-[3rem_1fr] gap-x-4 border-t border-white/[0.12] py-6">
                <span aria-hidden="true" className="font-serif text-[1.5rem] italic text-teal-300">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-serif text-[1.5rem] leading-snug text-white">{w.title}</h3>
                  <p className="mt-2 text-white/75">{w.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {about.values.length ? (
        <section aria-labelledby="values-title" className="section bg-white">
          <div className="wrap">
            <h2 id="values-title" className="text-h2">
              What matters <span className="accent">to me</span>
            </h2>
            <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {about.values.map((v) => (
                <li key={v.title} className="border-t border-navy/15 pt-5">
                  <h3 className="font-sans text-[1.0625rem] font-semibold text-navy">{v.title}</h3>
                  <p className="mt-2 text-slate">{v.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {shownCredentials.length ? (
        <section aria-labelledby="creds-title" className="section bg-ivory">
          <div className="wrap">
            <h2 id="creds-title" className="text-h2">
              Qualifications <span className="accent">&amp; memberships</span>
            </h2>
            <div className="mt-10 grid gap-10 lg:grid-cols-3">
              {credentialGroups.map((g) => {
                const items = shownCredentials.filter((c) => c.kind === g.kind)
                if (!items.length) return null
                return (
                  <div key={g.kind}>
                    <h3 className="text-label font-semibold uppercase text-teal-700">{g.title}</h3>
                    <ul className="mt-4 space-y-4">
                      {items.map((c) => (
                        <li key={c.name} className="rounded-md border border-line bg-white p-6">
                          {c.logo ? <img src={c.logo} alt="" className="mb-4 h-10 w-auto" loading="lazy" /> : null}
                          <p className="font-semibold text-navy">
                            {c.url ? (
                              <a href={c.url} rel="noopener" className="link">
                                {c.name}
                              </a>
                            ) : (
                              c.name
                            )}
                          </p>
                          {c.detail ? <p className="mt-1 text-small text-slate">{c.detail}</p> : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      ) : null}

      {about.photos.length ? (
        <section aria-label="Photographs" className="section bg-white">
          <div className="wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {about.photos.map((p) => (
              <figure key={p.src}>
                <picture>
                  {p.avif ? <source type="image/avif" srcSet={p.avif} /> : null}
                  <img src={p.src} width={p.width} height={p.height} alt={p.alt} loading="lazy" decoding="async" className="w-full rounded-md object-cover" />
                </picture>
                {p.caption ? <figcaption className="mt-3 text-small text-slate">{p.caption}</figcaption> : null}
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="who-about-title" className="section bg-ivory">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
          <div>
            <h2 id="who-about-title" className="text-h2">
              Who I <span className="accent">work with</span>
            </h2>
            <p className="mt-6 max-w-[26rem] text-lead text-slate">
              From one-off tax returns to ongoing bookkeeping, here’s where I can help.
            </p>
          </div>
          <ul className="border-t border-navy/15">
            {whoLinks.map((l) => (
              <li key={l.href} className="border-b border-navy/15">
                <a href={l.href} className="group flex items-center justify-between gap-6 py-6">
                  <span className="font-serif text-[1.375rem] leading-snug text-navy group-hover:text-teal-700 sm:text-[1.5rem]">{l.label}</span>
                  <Icon name="arrow" size={20} className="flex-none text-slate-500 group-hover:text-teal-700" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="working-title" className="section bg-white">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 id="working-title" className="text-h2">
              Working <span className="accent">with me</span>
            </h2>
            <p className="mt-6 max-w-[26rem] text-slate">A few things people often ask before getting in touch.</p>
            <a href="/faqs/" className="arrow-link mt-7">
              See all FAQs <Icon name="arrow" size={16} />
            </a>
          </div>
          <FaqList items={workingFaqs} />
        </div>
      </section>

      <CtaBand
        location="about-cta"
        text="Tell me a little about where things stand and what you’d like help with, and I’ll take it from there."
        title={
          <>
            I’d love to hear <span className="accent">about your business.</span>
          </>
        }
      />
    </>
  )
}
