/**
 * SERVICES
 * ------------------------------------------------------------------
 * Every statement here is based on services confirmed on the previous
 * website or in the redesign brief. Do not add scope (e.g. software,
 * management accounts, frequencies) until Jackie confirms it.
 * To add or edit a service, see REDESIGN_NOTES.md → "Updating services".
 */
import type { IllustrationKey } from '@/components/illustrations'

export type ServiceSlug =
  | 'bookkeeping'
  | 'self-assessment'
  | 'vat-returns'
  | 'payroll'
  | 'cis-support'
  | 'catch-up-bookkeeping'

export interface Point {
  title: string
  text: string
}

export interface Audience {
  title: string
  text: string
  href?: string
}

export interface Service {
  slug: ServiceSlug
  /** Full display name */
  name: string
  /** Short name for menus and buttons */
  shortName: string
  /** Value shown in the contact form's service field and in the enquiry email */
  formLabel: string
  /** Customer-focused headline */
  headline: string
  /** One line used in menus and lists */
  summary: string
  /** Hero paragraph on the service page */
  intro: string
  featured: boolean
  illustration: IllustrationKey
  /** "Sound familiar?" situations */
  pains: string[]
  suitableFor: Audience[]
  included: Point[]
  benefits: Point[]
  faqIds: string[]
  related: ServiceSlug[]
  enquiryLabel: string
  seo: { title: string; description: string }
}

export const services: Service[] = [
  {
    slug: 'bookkeeping',
    name: 'Everyday Bookkeeping',
    shortName: 'Bookkeeping',
    formLabel: 'Everyday bookkeeping',
    headline: 'Know where your business stands.',
    summary: 'Day-to-day records and bank reconciliations, kept accurate and up to date.',
    intro:
      'I’ll keep your day-to-day records accurate and up to date, from recording income and expenses to reconciling your bank accounts. You’ll have a clear picture of where your business stands, and your accounts and tax return become far more straightforward.',
    featured: true,
    illustration: 'ledger',
    pains: [
      'You’re never quite sure whether every payment has been recorded.',
      'Your bank statements and your records don’t quite match.',
      'Bookkeeping gets pushed to evenings and weekends, then pushed again.',
      'Year end arrives and the paperwork is still in a pile.',
    ],
    suitableFor: [
      {
        title: 'Sole traders and the self-employed',
        text: 'Keep your income and expenses in order all year, not just at tax return time.',
        href: '/who-i-help/sole-traders/',
      },
      {
        title: 'Small businesses',
        text: 'Ongoing support from one bookkeeper who gets to know how your business works.',
        href: '/who-i-help/small-businesses/',
      },
      {
        title: 'Contractors and subcontractors',
        text: 'Everyday bookkeeping alongside your CIS records, so everything lines up.',
        href: '/who-i-help/construction/#contractors',
      },
    ],
    included: [
      {
        title: 'Recording income and expenses',
        text: 'Your sales, purchases and costs entered accurately and kept up to date.',
      },
      {
        title: 'Bank reconciliations',
        text: 'Your records checked against your bank statements regularly, so discrepancies are caught early.',
      },
      {
        title: 'Organised, up-to-date records',
        text: 'Everything kept tidy and in one place, so information is easy to find when you need it.',
      },
      {
        title: 'Ready for year end',
        text: 'Records in good order, making your accounts and tax return far more straightforward.',
      },
    ],
    benefits: [
      {
        title: 'A clear picture',
        text: 'Up-to-date records mean you can see how the business is doing without guesswork.',
      },
      {
        title: 'Your evenings back',
        text: 'Less time on admin and more time for your work, your family or simply a night off.',
      },
      {
        title: 'Fewer surprises',
        text: 'Regular reconciliation means problems are spotted early, while they’re still easy to put right.',
      },
    ],
    faqIds: ['what-does-a-bookkeeper-do', 'self-employed', 'behind'],
    related: ['self-assessment', 'vat-returns', 'catch-up-bookkeeping'],
    enquiryLabel: 'Ask about bookkeeping',
    seo: {
      title: 'Everyday Bookkeeping & Bank Reconciliations',
      description:
        'Accurate, up-to-date bookkeeping and bank reconciliations from Jackie Nicholson, an independent bookkeeper for sole traders and small businesses.',
    },
  },
  {
    slug: 'self-assessment',
    name: 'Self Assessment',
    shortName: 'Self Assessment',
    formLabel: 'Self Assessment tax return',
    headline: 'Take the stress out of tax returns.',
    summary: 'Self Assessment tax returns prepared carefully and submitted to HMRC for you.',
    intro:
      'I prepare Self Assessment tax returns for individuals and sole traders, checking everything carefully and submitting it to HMRC for you. I’ll explain exactly what I need from you in plain English, so the tax return stops being something you dread.',
    featured: true,
    illustration: 'taxReturn',
    pains: [
      'The tax return sits on your mind for weeks before you start it.',
      'HMRC’s online forms feel confusing and easy to get wrong.',
      'A year’s paperwork is scattered across emails, apps and envelopes.',
      'You’ve left it until the last minute before and don’t want to again.',
    ],
    suitableFor: [
      {
        title: 'Individuals',
        text: 'If you need to complete a Self Assessment return, I can prepare it and explain what’s needed.',
      },
      {
        title: 'Sole traders and the self-employed',
        text: 'Pair your tax return with everyday bookkeeping and the whole year becomes simpler.',
        href: '/who-i-help/sole-traders/',
      },
      {
        title: 'Subcontractors in construction',
        text: 'Your return prepared with your CIS deductions properly recorded.',
        href: '/who-i-help/construction/#subcontractors',
      },
    ],
    included: [
      {
        title: 'Preparing your return',
        text: 'Your Self Assessment tax return prepared carefully and accurately.',
      },
      {
        title: 'Filing with HMRC',
        text: 'Your return submitted to HMRC on your behalf.',
      },
      {
        title: 'Plain-English guidance',
        text: 'A clear explanation of the information I need from you, without the jargon.',
      },
      {
        title: 'Tidy records through the year',
        text: 'For sole traders, income and expense records kept in order, so the return is simple when it comes round.',
      },
    ],
    benefits: [
      {
        title: 'One less worry',
        text: 'Hand the return to someone who does this every year, and stop carrying it around in your head.',
      },
      {
        title: 'Confidence in the detail',
        text: 'Your return is prepared with care from organised records, not pieced together in a rush.',
      },
      {
        title: 'January, reclaimed',
        text: 'No more late nights wrestling with forms as the deadline gets closer.',
      },
    ],
    faqIds: ['self-assessment', 'self-employed', 'organised'],
    related: ['bookkeeping', 'catch-up-bookkeeping', 'cis-support'],
    enquiryLabel: 'Ask about Self Assessment',
    seo: {
      title: 'Self Assessment Tax Returns',
      description:
        'Self Assessment tax returns prepared carefully and submitted to HMRC for you. Personal, plain-English support for individuals and sole traders from Jackie Nicholson.',
    },
  },
  {
    slug: 'vat-returns',
    name: 'VAT Returns',
    shortName: 'VAT Returns',
    formLabel: 'VAT returns',
    headline: 'Stay organised throughout the quarter.',
    summary: 'VAT returns prepared and submitted in line with Making Tax Digital.',
    intro:
      'I prepare and submit VAT returns in line with Making Tax Digital requirements, so you don’t have to wrestle with the rules yourself. With your records kept in order through the quarter, each return becomes far less of a scramble.',
    featured: false,
    illustration: 'quarters',
    pains: [
      'Every quarter end turns into a hunt for invoices and receipts.',
      'Making Tax Digital feels like one more set of rules to keep up with.',
      'You worry about getting a figure wrong on the return.',
      'VAT admin eats into time you’d rather spend on the business.',
    ],
    suitableFor: [
      {
        title: 'VAT-registered small businesses',
        text: 'Returns prepared from well-kept records, quarter after quarter.',
        href: '/who-i-help/small-businesses/',
      },
      {
        title: 'VAT-registered sole traders',
        text: 'Keep VAT and your everyday bookkeeping together in one place.',
        href: '/who-i-help/sole-traders/',
      },
    ],
    included: [
      {
        title: 'VAT return preparation',
        text: 'Your VAT return prepared from accurate, reconciled records.',
      },
      {
        title: 'Making Tax Digital submission',
        text: 'Returns submitted to HMRC in line with Making Tax Digital requirements.',
      },
      {
        title: 'Organised through the quarter',
        text: 'Paired with everyday bookkeeping, your records stay in order as you go rather than being pieced together at the last minute.',
      },
    ],
    benefits: [
      {
        title: 'Calmer quarter ends',
        text: 'No more last-minute scramble when the return is due.',
      },
      {
        title: 'Compliance handled with care',
        text: 'Returns prepared and submitted in line with the current requirements.',
      },
      {
        title: 'Clear explanations',
        text: 'If something on your return needs explaining, I’ll explain it in plain English.',
      },
    ],
    faqIds: ['mtd', 'what-does-a-bookkeeper-do', 'getting-started'],
    related: ['bookkeeping', 'payroll', 'catch-up-bookkeeping'],
    enquiryLabel: 'Ask about VAT returns',
    seo: {
      title: 'VAT Returns & Making Tax Digital',
      description:
        'VAT returns prepared and submitted in line with Making Tax Digital requirements. Personal bookkeeping support from Jackie Nicholson for small businesses and sole traders.',
    },
  },
  {
    slug: 'payroll',
    name: 'Payroll',
    shortName: 'Payroll',
    formLabel: 'Payroll',
    headline: 'Take the pressure out of payday.',
    summary: 'Payslips, RTI submissions and auto-enrolment, handled with care.',
    intro:
      'If you employ staff, I can run your payroll for you, including payslips, Real Time Information (RTI) submissions to HMRC and workplace pension auto-enrolment. Payday runs smoothly and you have one less thing to think about.',
    featured: false,
    illustration: 'payslip',
    pains: [
      'Payday seems to come round faster every month.',
      'RTI submissions and pension duties feel complicated.',
      'You worry about making a mistake with someone’s pay.',
      'Payroll admin pulls you away from running the business.',
    ],
    suitableFor: [
      {
        title: 'Small businesses with employees',
        text: 'Regular payroll handled by one person who knows your business.',
        href: '/who-i-help/small-businesses/',
      },
      {
        title: 'Employers in construction',
        text: 'Payroll for your employees alongside your CIS and bookkeeping.',
        href: '/who-i-help/construction/',
      },
    ],
    included: [
      {
        title: 'Payroll processing',
        text: 'Your payroll run carefully for each pay period.',
      },
      {
        title: 'Payslips',
        text: 'Clear payslips for your employees.',
      },
      {
        title: 'RTI submissions',
        text: 'Real Time Information submitted to HMRC.',
      },
      {
        title: 'Auto-enrolment',
        text: 'Support with your workplace pension auto-enrolment duties.',
      },
    ],
    benefits: [
      {
        title: 'Payday without the stress',
        text: 'Your payroll is taken care of, so you can get on with your week.',
      },
      {
        title: 'Done properly',
        text: 'Payslips, RTI and pension duties handled with care and attention to detail.',
      },
      {
        title: 'Someone to ask',
        text: 'Questions about payroll answered by the person who actually runs it.',
      },
    ],
    faqIds: ['payroll', 'what-does-a-bookkeeper-do', 'getting-started'],
    related: ['bookkeeping', 'vat-returns', 'cis-support'],
    enquiryLabel: 'Ask about payroll',
    seo: {
      title: 'Payroll Services for Small Businesses',
      description:
        'Payroll for small businesses, including payslips, RTI submissions to HMRC and workplace pension auto-enrolment, from independent bookkeeper Jackie Nicholson.',
    },
  },
  {
    slug: 'cis-support',
    name: 'CIS Support',
    shortName: 'CIS Support',
    formLabel: 'CIS support',
    headline: 'Straightforward support for the construction industry.',
    summary: 'CIS returns and deductions managed for contractors and subcontractors.',
    intro:
      'The Construction Industry Scheme comes with its own paperwork. I manage CIS returns and deductions for contractors and subcontractors, so you can concentrate on the job rather than the admin.',
    featured: false,
    illustration: 'construction',
    pains: [
      'If you’re a contractor, monthly CIS returns are easy to lose track of.',
      'You’re not sure what’s been deducted from your payments.',
      'Receipts and invoices live in the van.',
      'Admin waits for the weekend, after a long week on site.',
    ],
    suitableFor: [
      {
        title: 'Contractors',
        text: 'CIS returns prepared and submitted, with deductions recorded properly.',
        href: '/who-i-help/construction/#contractors',
      },
      {
        title: 'Subcontractors',
        text: 'Keep track of the deductions taken from your payments, ready for your tax return.',
        href: '/who-i-help/construction/#subcontractors',
      },
    ],
    included: [
      {
        title: 'CIS returns',
        text: 'Monthly CIS returns prepared and submitted for contractors.',
      },
      {
        title: 'Deduction records',
        text: 'CIS deductions recorded accurately and kept in order.',
      },
      {
        title: 'Support for subcontractors',
        text: 'Help keeping track of the deductions taken from your payments.',
      },
      {
        title: 'Joined-up records',
        text: 'CIS kept alongside your everyday bookkeeping, so everything lines up.',
      },
    ],
    benefits: [
      {
        title: 'More time on the job',
        text: 'Less paperwork after a long day on site.',
      },
      {
        title: 'Records that line up',
        text: 'Your CIS figures and your bookkeeping kept together and consistent.',
      },
      {
        title: 'Plain-English help',
        text: 'CIS explained clearly by someone who works with it.',
      },
    ],
    faqIds: ['cis', 'behind', 'getting-started'],
    related: ['bookkeeping', 'self-assessment', 'payroll'],
    enquiryLabel: 'Ask about CIS',
    seo: {
      title: 'CIS Support for Contractors & Subcontractors',
      description:
        'Construction Industry Scheme returns and deductions managed for contractors and subcontractors, alongside everyday bookkeeping, by Jackie Nicholson.',
    },
  },
  {
    slug: 'catch-up-bookkeeping',
    name: 'Catch-up Bookkeeping',
    shortName: 'Catch-up Bookkeeping',
    formLabel: 'Catch-up bookkeeping',
    headline: 'Behind on your books? Let’s start together.',
    summary: 'Records brought up to date, with a simple system to keep them that way.',
    intro:
      'If your bookkeeping has fallen behind, you’re far from alone, and it’s nothing to be embarrassed about. I’ll help bring your records up to date and put a simple system in place to keep them that way.',
    featured: false,
    illustration: 'catchUp',
    pains: [
      'There’s a box, a drawer or a carrier bag of receipts you’ve been avoiding.',
      'You’re months behind and don’t know where to begin.',
      'A deadline is getting closer and the records aren’t ready.',
      'You feel embarrassed about how far things have slipped.',
    ],
    suitableFor: [
      {
        title: 'Sole traders who’ve fallen behind',
        text: 'Get back on track before your next tax return.',
        href: '/who-i-help/sole-traders/',
      },
      {
        title: 'Small businesses with a backlog',
        text: 'Bring the books up to date and start the next period with a clean slate.',
        href: '/who-i-help/small-businesses/',
      },
      {
        title: 'Anyone who’s been putting it off',
        text: 'However long it’s been, we can start from where you are.',
      },
    ],
    included: [
      {
        title: 'A calm starting point',
        text: 'We’ll talk through where things are, without any judgement.',
      },
      {
        title: 'Records brought up to date',
        text: 'Your outstanding bookkeeping worked through and put in order.',
      },
      {
        title: 'A simple system',
        text: 'A straightforward way to keep on top of things from now on.',
      },
      {
        title: 'Ongoing support, if you’d like it',
        text: 'Move on to everyday bookkeeping so your records stay up to date.',
      },
    ],
    benefits: [
      {
        title: 'A weight lifted',
        text: 'The pile you’ve been avoiding becomes someone else’s job.',
      },
      {
        title: 'A clean slate',
        text: 'Up-to-date records and a fresh start for the months ahead.',
      },
      {
        title: 'A routine that works',
        text: 'A simple way of keeping on top of things that fits how you work.',
      },
    ],
    faqIds: ['behind', 'organised', 'getting-started'],
    related: ['bookkeeping', 'self-assessment', 'vat-returns'],
    enquiryLabel: 'Ask about catching up',
    seo: {
      title: 'Catch-up Bookkeeping for Overdue Records',
      description:
        'Behind on your bookkeeping? Jackie Nicholson can bring your records up to date and put a simple system in place to keep them that way. No judgement, just help.',
    },
  },
]

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s])) as Record<
  ServiceSlug,
  Service
>

export const featuredServices = services.filter((s) => s.featured)
export const supportingServices = services.filter((s) => !s.featured)

/** Options for the contact form's service field, in display order. */
export const GENERAL_ENQUIRY = 'Not sure yet / general question'
export const serviceFormOptions = [...services.map((s) => s.formLabel), GENERAL_ENQUIRY]

export function isServiceSlug(v: unknown): v is ServiceSlug {
  return typeof v === 'string' && v in serviceBySlug
}
