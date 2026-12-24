/**
 * SITE CONFIGURATION
 * ------------------------------------------------------------------
 * One place for business details and feature switches.
 *
 * RULE: only genuine, verified information goes here. Anything set to
 * `null`, `false` or an empty array is hidden from the public website
 * automatically. See CLIENT_INFORMATION_NEEDED.md for what is missing
 * and REDESIGN_NOTES.md for how to update each item.
 */

export interface SocialProfile {
  label: string
  url: string
}

export interface OpeningHours {
  /** e.g. 'Monday to Friday' */
  days: string
  /** e.g. '9am to 5pm' */
  hours: string
}

export const site = {
  name: 'Nicholson Bookkeeping Solutions',
  shortName: 'Nicholson Bookkeeping',
  owner: 'Jackie Nicholson',
  ownerRole: 'Founder & Bookkeeper',

  /** Canonical production URL (no trailing slash). */
  url: 'https://www.nicholsonbookkeepingsolutions.co.uk',

  phone: {
    display: '07729 028009',
    href: 'tel:+447729028009',
    e164: '+447729028009',
  },

  /** Existing working inbox. Keep until a branded mailbox is actually set up. */
  email: 'nicholsonbookkeepingsolutions@gmail.com',

  /**
   * Verified social profiles only. The previous site linked to a Facebook
   * *search* page, not a profile, so it is hidden until the real URL is
   * supplied. Example: { label: 'Facebook', url: 'https://www.facebook.com/…' }
   */
  social: [] as SocialProfile[],

  /** Public address. Leave null unless Jackie wants it published. */
  address: null as null | {
    streetAddress?: string
    addressLocality: string
    addressRegion?: string
    postalCode?: string
  },

  /** Areas served, e.g. ['Portsmouth', 'Hampshire']. Not yet confirmed. */
  serviceArea: [] as string[],

  /** Leave empty until confirmed by Jackie. */
  openingHours: [] as OpeningHours[],

  /** e.g. 'I usually reply within one working day.' Not yet confirmed. */
  responseExpectation: null as string | null,

  /** Signature line under Jackie's letters. */
  signoff: 'Jackie Nicholson',
} as const

/**
 * FEATURE FLAGS
 * Turn sections on only when genuine content exists.
 */
export const features = {
  /** Shows the testimonials section, the "Reviews" nav item and review schema. */
  testimonials: false,
  /** Shows verified qualifications, memberships and software certifications. */
  credentials: false,
  /** Shows the verified review rating (content/trust.ts → reviewSummary). */
  reviewSummary: false,
  /** Shows the confirmed experience statement (content/trust.ts → experience). */
  experience: false,
  /**
   * Southsea Design credit in the footer. Only switch on once the credit has
   * been approved by the client.
   */
  designCredit: false,
} as const

export const designCredit = {
  label: 'Website by Southsea Design',
  url: 'https://southseadesign.co/',
}

/**
 * FORM BACKEND
 * The live site already sends enquiries through FormSubmit to Jackie's inbox.
 * The redesign keeps that exact backend. `ajaxEndpoint` is used by the
 * JavaScript form; `htmlEndpoint` is the no-JavaScript fallback.
 */
export const formBackend = {
  ajaxEndpoint: `https://formsubmit.co/ajax/${site.email}`,
  htmlEndpoint: `https://formsubmit.co/${site.email}`,
}

/**
 * ANALYTICS
 * Event hooks are wired throughout the site but nothing is sent anywhere.
 * Before enabling a provider: update the privacy policy, add consent if the
 * provider sets cookies, then set `enabled: true` and connect it in
 * src/lib/analytics.ts. Never send form contents or other personal data.
 */
export const analytics = {
  enabled: false,
  /** true = only track after the visitor has accepted (cookie-based tools). */
  requiresConsent: true,
} as const
