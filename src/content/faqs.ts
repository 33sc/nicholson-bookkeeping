/**
 * FAQS
 * ------------------------------------------------------------------
 * Only questions answered by information from the previous website or
 * confirmed in the brief are published. Questions that need Jackie's
 * answer are listed in CLIENT_INFORMATION_NEEDED.md and in `pendingFaqs`
 * below. They are NOT rendered anywhere until moved into `faqs`.
 */
import { site } from '@/config/site'

export interface Faq {
  id: string
  q: string
  a: string
  group: 'bookkeeping' | 'tax' | 'getting-started'
}

export const faqs: Faq[] = [
  {
    id: 'what-does-a-bookkeeper-do',
    group: 'bookkeeping',
    q: 'What does a bookkeeper do?',
    a: 'A bookkeeper keeps your day-to-day financial records accurate and up to date. That means recording income and expenses, reconciling your bank accounts and keeping everything organised, so your accounts and tax returns are straightforward. For businesses, it can also include VAT returns, payroll and CIS returns.',
  },
  {
    id: 'self-employed',
    group: 'bookkeeping',
    q: 'Do I need a bookkeeper if I’m self-employed?',
    a: 'It’s not a legal requirement, but many sole traders find it saves hours of admin and a lot of worry. I can keep your income and expense records tidy throughout the year, so your Self Assessment tax return is simple when the deadline comes around.',
  },
  {
    id: 'behind',
    group: 'bookkeeping',
    q: 'Can you help if my bookkeeping is months behind?',
    a: 'Yes. It’s more common than you’d think, and nothing to be embarrassed about. Get in touch and I can help bring your records up to date and put a simple system in place to keep them that way.',
  },
  {
    id: 'self-assessment',
    group: 'tax',
    q: 'Can you help with my Self Assessment tax return?',
    a: 'Yes. I prepare Self Assessment tax returns for individuals and sole traders, checking everything carefully and submitting the return to HMRC for you.',
  },
  {
    id: 'mtd',
    group: 'tax',
    q: 'Can you help with Making Tax Digital?',
    a: 'For VAT, yes. I prepare and submit VAT returns in line with Making Tax Digital (MTD) requirements, so you don’t have to wrestle with the rules yourself. If you have a question about Making Tax Digital for Income Tax, please ask me and we can talk it through.',
  },
  {
    id: 'payroll',
    group: 'tax',
    q: 'Can you help with payroll?',
    a: 'Yes. If you employ staff, I can run your payroll, including payslips, Real Time Information (RTI) submissions to HMRC and workplace pension auto-enrolment.',
  },
  {
    id: 'cis',
    group: 'tax',
    q: 'Do you offer CIS support?',
    a: 'Yes. I manage Construction Industry Scheme (CIS) returns and deductions for contractors and subcontractors, alongside their everyday bookkeeping.',
  },
  {
    id: 'organised',
    group: 'getting-started',
    q: 'Do I need to have everything organised before I get in touch?',
    a: 'Not at all. You don’t need to have everything organised before getting in touch. Tell me where things are at the moment and we’ll start from there.',
  },
  {
    id: 'getting-started',
    group: 'getting-started',
    q: 'How do I get started?',
    a: `Call me on ${site.phone.display}, email me or send a message using the contact form. Tell me a little about your business and what you’d like help with. We’ll have a quick chat about where things are, and I’ll explain what I’d suggest, and what’s included, before anything starts.`,
  },
]

export const faqById = Object.fromEntries(faqs.map((f) => [f.id, f])) as Record<string, Faq>

export const faqGroups: { id: Faq['group']; title: string }[] = [
  { id: 'bookkeeping', title: 'Bookkeeping' },
  { id: 'tax', title: 'Tax, VAT, payroll and CIS' },
  { id: 'getting-started', title: 'Getting started' },
]

/** The five questions carried over from the previous homepage, plus one reassurance. */
export const homepageFaqIds = [
  'what-does-a-bookkeeper-do',
  'self-employed',
  'behind',
  'self-assessment',
]

/**
 * Awaiting Jackie's answers. Not rendered. Move an item into `faqs` (with
 * an `a` answer and a `group`) once Jackie has confirmed the wording.
 */
export const pendingFaqs = [
  'Can you work alongside my accountant?',
  'Can you help me switch bookkeepers?',
  'What records will I need to provide?',
  'How do I send you my receipts?',
  'Do you work remotely?',
  'Which areas do you cover?',
  'Which accounting software do you use?',
  'How do you protect my information?',
]
