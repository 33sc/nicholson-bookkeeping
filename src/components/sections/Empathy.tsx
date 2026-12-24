import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { Icon } from '@/components/ui/Icon'
import { Illustration } from '@/components/illustrations'

const problems = [
  {
    title: 'The paperwork keeps piling up',
    text: 'Receipts, invoices and bank statements are waiting for a free evening that never quite arrives.',
  },
  {
    title: 'You’re losing time to admin',
    text: 'Evenings and weekends disappear into spreadsheets when you’d rather be doing almost anything else.',
  },
  {
    title: 'You’re worried about falling behind',
    text: 'Deadlines are approaching and you’re unsure where to begin.',
  },
]

export function Empathy() {
  return (
    <section aria-labelledby="empathy-title" className="section bg-white">
      <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-y-12">
        <div className="lg:pt-1">
          <h2 id="empathy-title" className="text-h2">
            Sound <span className="accent">familiar?</span>
          </h2>
          <p className="mt-5 max-w-[26rem] text-lead text-slate">
            Running a business is demanding enough without spending your evenings catching up on paperwork.
          </p>
        </div>

        <ol className="border-t border-line">
          {problems.map((s, i) => (
            <li
              key={s.title}
              className="reveal grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-line py-5 sm:grid-cols-[3.25rem_1fr] sm:py-6"
              style={{ '--d': `${i * 70}ms` } as React.CSSProperties}
            >
              <span aria-hidden="true" className="pt-1 font-serif text-[1.375rem] italic leading-none text-teal-700">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-serif text-[1.375rem] leading-snug text-navy sm:text-[1.5rem]">{s.title}</h3>
                <p className="mt-1.5 max-w-[36rem] text-slate">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* Reassurance: full width, with the receipts illustration */}
        <div className="reveal relative grid items-center gap-x-10 gap-y-6 overflow-hidden rounded-md bg-mint px-7 py-8 sm:px-10 sm:py-9 md:grid-cols-[auto_minmax(0,1fr)_auto] lg:col-span-2 print:block">
          <svg viewBox="0 0 400 200" aria-hidden="true" className="pointer-events-none absolute -bottom-12 -right-10 w-64 text-teal/20" fill="currentColor">
            <path d="M4 124C46 186 182 206 396 4C206 172 70 174 4 124Z" />
          </svg>
          <Illustration name="receipts" draw className="relative hidden w-[9.5rem] md:block lg:w-[11rem] print:!hidden" />
          <div className="relative">
            <p className="font-serif text-[1.625rem] leading-snug text-navy sm:text-[1.75rem]">You’re certainly not alone.</p>
            <p className="mt-2 max-w-[34rem] text-navy/80">
              Whatever state your books are in, we can start from where you are and work through things together.
            </p>
          </div>
          <div className="relative flex flex-col gap-x-8 gap-y-4 xs:flex-row xs:items-center md:flex-col md:items-start lg:flex-row lg:items-center">
            <EnquiryLink location="empathy" className="btn btn-primary self-start whitespace-nowrap">
              Speak to Jackie <Icon name="arrow" size={18} />
            </EnquiryLink>
            <a href="/services/catch-up-bookkeeping/" className="arrow-link whitespace-nowrap">
              Catch-up support <Icon name="arrow" size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
