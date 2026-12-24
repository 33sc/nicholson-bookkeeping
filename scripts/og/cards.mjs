/**
 * Social sharing cards (Open Graph / Twitter), one per page.
 * `key` matches the page path: '/services/payroll/' -> 'services-payroll'.
 * 'default' is the homepage card and the fallback for any page without one.
 * Headlines are the pages' own headings, so cards never promise anything the
 * page doesn't. `lines` caps the heading's lines (default 3); it shrinks to fit.
 * Regenerate the images with: node scripts/og/generate.mjs
 */
export const ogCards = [
  { key: 'default', eyebrow: 'Independent bookkeeping & tax support', lead: 'Your books in order.', accent: 'Your time back.' , lines: 2 },
  { key: 'services', eyebrow: 'Services', lead: 'Bookkeeping and tax support,', accent: 'explained clearly.' },
  { key: 'services-bookkeeping', eyebrow: 'Everyday Bookkeeping', lead: 'Know where your', accent: 'business stands.' },
  { key: 'services-self-assessment', eyebrow: 'Self Assessment', lead: 'Take the stress out', accent: 'of tax returns.' },
  { key: 'services-vat-returns', eyebrow: 'VAT Returns', lead: 'Stay organised', accent: 'throughout the quarter.' , lines: 2 },
  { key: 'services-payroll', eyebrow: 'Payroll', lead: 'Take the pressure', accent: 'out of payday.' },
  { key: 'services-cis-support', eyebrow: 'CIS Support', lead: 'Straightforward support for the', accent: 'construction industry.' },
  { key: 'services-catch-up-bookkeeping', eyebrow: 'Catch-up Bookkeeping', lead: 'Behind on your books?', accent: 'Let’s start together.' , lines: 2 },
  { key: 'who-i-help', eyebrow: 'Who I help', lead: 'Bookkeeping that fits', accent: 'the way you work.' , lines: 2 },
  { key: 'who-i-help-sole-traders', eyebrow: 'Sole traders & the self-employed', lead: 'You run the business.', accent: 'I’ll keep the books in order.' },
  { key: 'who-i-help-small-businesses', eyebrow: 'Small businesses', lead: 'Dependable support for the', accent: 'numbers behind your business.' },
  { key: 'who-i-help-construction', eyebrow: 'Construction', lead: 'Bookkeeping for', accent: 'contractors and subcontractors.' },
  { key: 'about', eyebrow: 'About Jackie', lead: 'The bookkeeper you’ll', accent: 'actually speak to.' , lines: 2 },
  { key: 'support-finder', eyebrow: 'Support finder', lead: 'Find the right support', accent: 'in about a minute.' , lines: 2 },
  { key: 'faqs', eyebrow: 'FAQs', lead: 'Questions people', accent: 'often ask.' },
  { key: 'contact', eyebrow: 'Contact', lead: 'Let’s take the paperwork', accent: 'off your plate.' , lines: 2 },
]

/** Alt text for a card, used in og:image:alt and twitter:image:alt. */
export function ogAlt(card) {
  return `Nicholson Bookkeeping Solutions, ${card.eyebrow}: ${card.lead} ${card.accent} With a photo of Jackie Nicholson.`
}
