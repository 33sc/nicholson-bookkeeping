import { commitments, credentials } from '@/content/trust'
import { features } from '@/config/site'

/**
 * Editorial commitments strip under the hero. When verified credentials
 * (memberships, software certifications) are added in content/trust.ts and
 * features.credentials is switched on, a logo row appears beneath.
 */
export function CredibilityStrip() {
  const showCredentials = features.credentials && credentials.length > 0
  return (
    <section id="why-us" aria-labelledby="commitments-title" className="relative border-b border-line bg-ivory">
      <div className="wrap py-12 lg:py-16">
        <div className="grid gap-y-8 lg:grid-cols-[13rem_1fr] lg:gap-x-12">
          <h2 id="commitments-title" className="font-serif text-[1.375rem] leading-snug text-navy lg:pt-1">
            What you can <span className="accent">expect</span> from me
          </h2>
          <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
            {commitments.map((c, i) => (
              <li key={c.title} className="relative border-t border-navy/15 pt-5">
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-[2px] w-10 bg-teal"
                  style={{ width: `${1.5 + i * 0.75}rem` }}
                />
                <p className="font-sans text-[1.0625rem] font-semibold text-navy">{c.title}</p>
                <p className="mt-2 text-[0.96875rem] leading-relaxed text-slate">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
        {showCredentials ? (
          <div className="mt-12 border-t border-line pt-8">
            <p className="mb-6 text-label font-semibold uppercase text-slate-500">Memberships &amp; accreditations</p>
            <ul className="flex flex-wrap items-center gap-x-12 gap-y-6">
              {credentials.map((c) => {
                const mark = c.logo ? (
                  <img src={c.logo} alt={c.name} className="h-10 w-auto" loading="lazy" />
                ) : (
                  <span className="block">
                    <span className="block font-semibold text-navy">{c.name}</span>
                    {c.detail ? <span className="block text-small text-slate">{c.detail}</span> : null}
                  </span>
                )
                return (
                  <li key={c.name}>
                    {c.url ? (
                      <a href={c.url} rel="noopener" className="block opacity-85 transition hover:opacity-100">
                        {mark}
                      </a>
                    ) : (
                      mark
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  )
}
