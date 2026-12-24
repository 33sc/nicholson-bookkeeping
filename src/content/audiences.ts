/**
 * WHO I HELP
 * Used by the homepage tabs, the /who-i-help/ index and the audience pages.
 */
import type { ServiceSlug } from './services'
import type { IllustrationKey } from '@/components/illustrations'

export interface AudienceTab {
  id: string
  /** Tab label in the visitor's voice */
  label: string
  headline: string
  copy: string
  services: ServiceSlug[]
  benefits: string[]
  cta: { label: string; href: string }
  enquiryService: ServiceSlug
  illustration: IllustrationKey
}

export const audienceTabs: AudienceTab[] = [
  {
    id: 'self-employed',
    label: 'I’m self-employed',
    headline: 'Keep on top of things all year, not just in January.',
    copy: 'When you work for yourself, every invoice, receipt and expense is down to you. I’ll keep your records up to date through the year, so your Self Assessment tax return is simple when the deadline comes around.',
    services: ['bookkeeping', 'self-assessment', 'catch-up-bookkeeping'],
    benefits: [
      'Income and expenses recorded as you go',
      'Bank accounts reconciled regularly',
      'A tax return that isn’t a last-minute rush',
    ],
    cta: { label: 'How I help sole traders', href: '/who-i-help/sole-traders/' },
    enquiryService: 'bookkeeping',
    illustration: 'receipts',
  },
  {
    id: 'small-business',
    label: 'I run a small business',
    headline: 'Dependable support for the numbers behind your business.',
    copy: 'From everyday bookkeeping and bank reconciliations to VAT returns and payroll, I can look after the financial admin that keeps a small business running, and explain it all in plain English.',
    services: ['bookkeeping', 'vat-returns', 'payroll'],
    benefits: [
      'Bookkeeping and reconciliations kept up to date',
      'VAT returns in line with Making Tax Digital',
      'Payslips, RTI and auto-enrolment handled',
    ],
    cta: { label: 'How I help small businesses', href: '/who-i-help/small-businesses/' },
    enquiryService: 'bookkeeping',
    illustration: 'quarters',
  },
  {
    id: 'tax-return',
    label: 'I need help with my tax return',
    headline: 'Your Self Assessment, prepared properly.',
    copy: 'If you need to complete a Self Assessment tax return, I can prepare it for you, explain what I need in plain English and submit it to HMRC for you.',
    services: ['self-assessment', 'bookkeeping'],
    benefits: [
      'A clear list of what I need from you',
      'Your return prepared accurately',
      'Submitted to HMRC for you',
    ],
    cta: { label: 'More about Self Assessment', href: '/services/self-assessment/' },
    enquiryService: 'self-assessment',
    illustration: 'taxReturn',
  },
  {
    id: 'construction',
    label: 'I work in construction',
    headline: 'CIS and bookkeeping that keep up with the job.',
    copy: 'Contractors and subcontractors have extra paperwork to think about. I manage CIS returns and deductions alongside your everyday bookkeeping, so the admin doesn’t follow you home from site.',
    services: ['cis-support', 'bookkeeping', 'self-assessment'],
    benefits: [
      'CIS returns and deductions managed',
      'Records that line up with your payments',
      'Support for contractors and subcontractors',
    ],
    cta: { label: 'How I help in construction', href: '/who-i-help/construction/' },
    enquiryService: 'cis-support',
    illustration: 'construction',
  },
]

export interface AudiencePageContent {
  slug: 'sole-traders' | 'small-businesses' | 'construction'
  label: string
  navLabel: string
  title: string
  intro: string
  /** One-line summary for the /who-i-help/ index (not a repeat of the intro) */
  summary: string
  /** Closing call-to-action text */
  ctaText: string
  /** Intro above the page's FAQs */
  faqIntro: string
  situations: string[]
  servicesIntro: string
  services: { slug: ServiceSlug; note?: string }[]
  approach: { title: string; text: string }[]
  faqIds: string[]
  enquiryService: ServiceSlug
  illustration: IllustrationKey
  /** Optional sub-audiences with their own anchor, e.g. #contractors */
  segments?: { id: string; title: string; text: string; points: string[]; service: ServiceSlug; cta: string; ctaContext: string }[]
  seo: { title: string; description: string }
}

const approachCommon = {
  direct: {
    title: 'You’ll deal directly with me',
    text: 'No call centres and no being passed around. The person you speak to is the person doing the work.',
  },
  plain: {
    title: 'Everything in plain English',
    text: 'Your finances explained clearly, without confusing accounting jargon.',
  },
  noJudgement: {
    title: 'No judgement, whatever the state of things',
    text: 'Falling behind happens. You’ll get practical help, not a lecture.',
  },
}

export const audiencePages: AudiencePageContent[] = [
  {
    slug: 'sole-traders',
    label: 'Sole traders & the self-employed',
    navLabel: 'Sole traders',
    title: 'You run the business. I’ll keep the books in order.',
    intro:
      'Working for yourself means wearing every hat, including the one marked “paperwork”. I help sole traders and self-employed professionals keep their income and expense records tidy through the year, and prepare their Self Assessment tax returns.',
    summary: 'Bookkeeping and tax returns for people who work for themselves, so the paperwork stops eating into your evenings.',
    ctaText: 'Tell me what you do and how you keep track of things at the moment, and I’ll suggest the simplest way forward.',
    faqIntro: 'If you work for yourself and your question isn’t covered here, just ask.',
    situations: [
      'Receipts collect in your wallet, your car and your inbox.',
      'The books get done late at night, when you’re already tired.',
      'January arrives and the tax return still isn’t started.',
      'You’ve fallen behind and aren’t sure where to begin.',
    ],
    servicesIntro: 'Services that tend to suit sole traders and the self-employed:',
    services: [
      { slug: 'bookkeeping' },
      { slug: 'self-assessment' },
      { slug: 'catch-up-bookkeeping' },
      { slug: 'vat-returns', note: 'If you’re VAT registered' },
    ],
    approach: [approachCommon.direct, approachCommon.plain, approachCommon.noJudgement],
    faqIds: ['self-employed', 'self-assessment', 'behind', 'organised'],
    enquiryService: 'bookkeeping',
    illustration: 'receipts',
    seo: {
      title: 'Bookkeeping for Sole Traders & the Self-Employed',
      description:
        'Everyday bookkeeping, Self Assessment tax returns and catch-up support for sole traders and self-employed professionals, from independent bookkeeper Jackie Nicholson.',
    },
  },
  {
    slug: 'small-businesses',
    label: 'Small businesses',
    navLabel: 'Small businesses',
    title: 'Dependable support for the numbers behind your business.',
    intro:
      'As a business grows, so does the admin. I provide ongoing bookkeeping, VAT returns and payroll for small businesses, with one person you can call who understands how your business works.',
    summary: 'Bookkeeping, VAT returns and payroll from one person who understands how your business runs.',
    ctaText: 'Tell me what the business does and which parts of the admin take up most of your time, and we’ll work out where I can help.',
    faqIntro: 'If you have a question about your business that isn’t covered here, just ask.',
    situations: [
      'Bookkeeping keeps slipping down the to-do list.',
      'VAT quarters seem to come round faster each time.',
      'You’ve taken on staff and payroll feels daunting.',
      'You’d like a clearer picture of how the business is doing.',
    ],
    servicesIntro: 'Support for the financial admin that keeps a small business running:',
    services: [
      { slug: 'bookkeeping' },
      { slug: 'vat-returns' },
      { slug: 'payroll' },
      { slug: 'catch-up-bookkeeping', note: 'If you have a backlog' },
    ],
    approach: [
      approachCommon.direct,
      approachCommon.plain,
      {
        title: 'Support that fits how you work',
        text: 'I’ll take the time to understand your business and where you need the most help before we get started.',
      },
    ],
    faqIds: ['what-does-a-bookkeeper-do', 'mtd', 'payroll', 'getting-started'],
    enquiryService: 'bookkeeping',
    illustration: 'quarters',
    seo: {
      title: 'Bookkeeping, VAT & Payroll for Small Businesses',
      description:
        'Ongoing bookkeeping, VAT returns and payroll for small businesses, with direct access to your bookkeeper. Personal support from Jackie Nicholson.',
    },
  },
  {
    slug: 'construction',
    label: 'Construction',
    navLabel: 'Construction',
    title: 'Straightforward bookkeeping for contractors and subcontractors.',
    intro:
      'Construction work brings its own paperwork, from contractors’ monthly CIS returns to the deductions taken from subcontractors’ pay. I help contractors and subcontractors stay on top of CIS alongside their everyday bookkeeping and tax returns.',
    summary: 'CIS returns, deduction records, bookkeeping and tax returns for contractors and subcontractors.',
    ctaText: 'Tell me about the work you do and where the paperwork has got to. A rough idea is plenty to start with.',
    faqIntro: 'If you have a CIS or bookkeeping question that isn’t covered here, just ask.',
    situations: [
      'Invoices and receipts live in the van.',
      'If you’re a contractor, monthly CIS returns are easy to lose track of.',
      'You’re not sure what’s been deducted from your payments.',
      'Admin waits for the weekend, after a long week on site.',
    ],
    servicesIntro: 'Support for contractors, subcontractors and construction businesses:',
    services: [
      { slug: 'cis-support' },
      { slug: 'bookkeeping' },
      { slug: 'self-assessment', note: 'For subcontractors and sole traders' },
      { slug: 'payroll', note: 'If you employ staff' },
    ],
    approach: [approachCommon.direct, approachCommon.plain, approachCommon.noJudgement],
    faqIds: ['cis', 'behind', 'self-assessment', 'getting-started'],
    enquiryService: 'cis-support',
    illustration: 'construction',
    segments: [
      {
        id: 'contractors',
        title: 'If you’re a contractor',
        text: 'When you pay subcontractors, CIS adds monthly returns and deduction records to your paperwork. I’ll help you keep on top of it alongside your everyday books.',
        points: [
          'Monthly CIS returns prepared and submitted',
          'Deductions from subcontractors’ payments recorded properly',
          'CIS kept alongside your everyday bookkeeping',
          'Payroll too, if you employ staff',
        ],
        service: 'cis-support',
        cta: 'Ask about CIS',
        ctaContext: ' for contractors',
      },
      {
        id: 'subcontractors',
        title: 'If you’re a subcontractor',
        text: 'If CIS is deducted from your payments, those deductions need keeping track of so they’re properly recorded in your tax return.',
        points: [
          'The deductions from your payments kept in order',
          'Records ready for your Self Assessment tax return',
          'Everyday bookkeeping for your income and expenses',
          'Help getting up to date if things have slipped',
        ],
        service: 'cis-support',
        cta: 'Ask about CIS',
        ctaContext: ' for subcontractors',
      },
    ],
    seo: {
      title: 'Bookkeeping & CIS Support for Construction',
      description:
        'CIS returns and deductions, everyday bookkeeping and Self Assessment for contractors and subcontractors in the construction industry, from Jackie Nicholson.',
    },
  },
]

export const audiencePageBySlug = Object.fromEntries(audiencePages.map((a) => [a.slug, a])) as Record<
  AudiencePageContent['slug'],
  AudiencePageContent
>
