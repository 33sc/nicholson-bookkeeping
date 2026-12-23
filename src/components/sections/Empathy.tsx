import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { Icon } from '@/components/ui/Icon'
import { Illustration } from '@/components/illustrations'

const situations = [
  {
    title: 'Receipts are piling up',
    text: 'In a drawer, a shoebox or the glovebox, waiting for a free evening that never quite arrives.',
  },
  {
    title: 'Your weekends disappear into spreadsheets',
    text: 'Time you’d much rather spend with your family, or simply switching off.',
  },
  {
    title: 'Deadlines are always at the back of your mind',
    text: 'Tax returns, VAT and payroll dates have a habit of creeping up on you.',
  },
  {
    title: 'You’re not sure where the business stands',
    text: 'Without up-to-date records, it’s hard to make decisions with confidence.',
  },
  {
    title: 'You’re embarrassed by how far behind things are',
    text: 'So asking for help gets put off, and the pile quietly grows.',
  },
]

export function Empathy() {
  return (
    <section aria-labelledby="empathy-title" className="section bg-white">
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
          <h2 id="empathy-title" className="text-h2">
            Sound <span className="accent">familiar?</span>
          </h2>
          <p className="mt-6 max-w-[26rem] text-lead text-slate">
            Running a business is demanding enough without spending your evenings catching up on paperwork.
          </p>
          <Illustration name="receipts" draw className="mt-10 hidden max-w-[20rem] lg:block" />
        </div>

        <div>
          <ol className="border-t border-line">
            {situations.map((s, i) => (
              <li key={s.title} className="reveal grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-line py-6 sm:grid-cols-[3.5rem_1fr] sm:py-7" style={{ '--d': `${i * 70}ms` } as React.CSSProperties}>
                <span aria-hidden="true" className="pt-0.5 font-serif text-[1.375rem] italic leading-none text-teal-700">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="font-serif text-[1.375rem] leading-snug text-navy sm:text-[1.5rem]">{s.title}</p>
                  <p className="mt-1.5 text-slate">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="reveal relative mt-12 overflow-hidden rounded-md bg-mint px-7 py-9 sm:px-10 sm:py-11">
            <svg viewBox="0 0 400 200" aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-10 w-64 text-teal/20" fill="currentColor">
              <path d="M4 124C46 186 182 206 396 4C206 172 70 174 4 124Z" />
            </svg>
            <p className="relative font-serif text-h3 text-navy">You’re certainly not alone.</p>
            <p className="relative mt-4 max-w-[34rem] text-lead text-navy/80">
              Whatever state your books are in, we can start from where you are and work through things together.
            </p>
            <div className="relative mt-8 flex flex-col gap-x-7 gap-y-4 sm:flex-row sm:items-center">
              <EnquiryLink service="catch-up-bookkeeping" location="empathy" className="btn btn-primary">
                Let’s get things organised <Icon name="arrow" size={18} />
              </EnquiryLink>
              <a href="/services/catch-up-bookkeeping/" className="arrow-link">
                How catch-up bookkeeping works <Icon name="arrow" size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
