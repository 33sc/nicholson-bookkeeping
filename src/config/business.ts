/**
 * BUSINESS INFORMATION: the one file to edit
 * ==================================================================
 * Every fact about Jackie and the business that the website shows lives
 * here. Components never hard-code these details.
 *
 * THE RULE: only add genuine information that Jackie has confirmed.
 * - Anything left as `null` or `[]` is hidden automatically: no empty
 *   boxes, no placeholders.
 * - Reviews, credentials, the rating and the experience line ALSO need
 *   their switch in `publish` (at the bottom) turned on, so details can be
 *   added and checked before they go live.
 *
 * See CONTENT_HANDOVER.md for where each item appears on the site.
 */

// ---------------------------------------------------------------- types

export interface Testimonial {
  /** Exactly what the client wrote. Never reword the meaning. */
  quote: string
  name: string
  /** Only with the client's permission */
  business?: string
  occupation?: string
  /** e.g. 'Google review' */
  source?: string
  sourceUrl?: string
  /** Path under /public, e.g. '/images/clients/jane.webp' */
  photo?: string
  logo?: string
  /** Service slugs this review relates to, e.g. ['bookkeeping'], to also show it on those pages */
  services?: string[]
}

export interface CaseStudy {
  title: string
  challenge: string
  work: string
  outcome: string
  quote?: Testimonial
}

export interface Credential {
  /** Exactly as the organisation writes it, e.g. 'Association of Accounting Technicians' */
  name: string
  /** e.g. 'Licensed member', 'Level 3 Certificate in Bookkeeping' */
  detail?: string
  /** Path under /public to a logo you are licensed to use */
  logo?: string
  /** Link to a public register or verification page */
  url?: string
}

export interface ReviewSummary {
  /** e.g. 'Google' */
  source: string
  /** Exactly as the source shows it, out of 5, e.g. 4.9 */
  rating: number
  /** Number of reviews the rating is based on */
  count: number
  url: string
}

export interface OpeningHours {
  /** e.g. 'Monday to Friday' */
  days: string
  /** e.g. '9am to 5pm' */
  hours: string
}

export interface Photo {
  /** WebP file under /public, e.g. '/images/about/desk-1200.webp' */
  src: string
  /** Optional AVIF version of the same image */
  avif?: string
  width: number
  height: number
  /** Describe what is in the photo, e.g. 'Jackie working at her desk' */
  alt: string
  caption?: string
}

export interface Value {
  title: string
  text: string
}

// ---------------------------------------------------------------- details

export const business = {
  // ---- Contact ------------------------------------------------------
  phone: {
    display: '07729 028009',
    href: 'tel:+447729028009',
    e164: '+447729028009',
  },

  /**
   * The working inbox enquiries are sent to (via FormSubmit). Only change
   * this once a new mailbox exists and has been tested: the contact form
   * sends to whatever address is here.
   */
  email: 'nicholsonbookkeepingsolutions@gmail.com',

  /** Hours Jackie is happy to publish, e.g. [{ days: 'Monday to Friday', hours: '9am to 5pm' }] */
  openingHours: [] as OpeningHours[],

  /** e.g. 'I usually reply within one working day.' Shown in the contact panel and after sending. */
  responseExpectation: null as string | null,

  // ---- Where and how Jackie works ----------------------------------
  /**
   * One sentence in Jackie's words, e.g. 'I work remotely, by phone, email
   * and video call, and can meet in person locally.' Shown in the contact
   * panel.
   */
  workingArrangements: null as string | null,

  /**
   * Towns, cities or counties Jackie wants to name, e.g. ['Portsmouth',
   * 'Hampshire']. Used in search engine data (areaServed) only. Do not
   * create separate location pages.
   */
  serviceArea: [] as string[],

  /** Only if Jackie wants an address published. */
  address: null as null | {
    streetAddress?: string
    addressLocality: string
    addressRegion?: string
    postalCode?: string
  },

  // ---- Online profiles ---------------------------------------------
  /** The business page itself, e.g. 'https://www.facebook.com/…' (not a search link) */
  facebookUrl: null as string | null,
  /** The Google Business Profile / Maps listing URL */
  googleBusinessProfileUrl: null as string | null,
  /** Any other genuine profiles, e.g. { label: 'LinkedIn', url: '…' } */
  otherProfiles: [] as { label: string; url: string }[],

  // ---- About Jackie --------------------------------------------------
  /** e.g. 'Bookkeeping since 2012'. Shown under the hero and on the About page. */
  experience: null as string | null,

  biography: {
    /** Why Jackie started the business, one string per paragraph */
    whyStarted: [] as string[],
    /** Earlier roles, kinds of businesses, training: one string per paragraph */
    background: [] as string[],
  },

  /** Three to six short values, e.g. { title: 'No question too small', text: '…' } */
  values: [] as Value[],

  /** Genuine photographs for the About page gallery. Never stock or AI images. */
  photos: [] as Photo[],

  // ---- Credentials -------------------------------------------------
  qualifications: [] as Credential[],
  /** Professional bodies, including anti-money-laundering (AML) supervision */
  memberships: [] as Credential[],
  /** Accounting software used, and partner/certification status only if held */
  software: [] as Credential[],
  /** e.g. { name: 'Professional indemnity insurance', detail: 'Cover provided by …' } */
  insurance: [] as Credential[],
  /** Other registrations, e.g. HMRC agent status, if Jackie wants them shown */
  registrations: [] as Credential[],
  /** ICO data protection registration number, e.g. 'ZA123456'. Shown in the privacy policy. */
  icoRegistrationNumber: null as string | null,

  // ---- Reviews -------------------------------------------------------
  /** Approved client testimonials, with written permission to publish */
  testimonials: [] as Testimonial[],
  /** From a real public review profile only */
  reviewSummary: null as ReviewSummary | null,
  /** One real, approved customer story */
  featuredStory: null as CaseStudy | null,
}

// ---------------------------------------------------------------- publish switches

/**
 * Turn each on only once the matching details above are filled in and
 * approved by Jackie.
 */
export const publish = {
  /** Reviews section, "Reviews" menu item, review data for search engines */
  testimonials: false,
  /** Qualifications, memberships, software, insurance and registrations */
  credentials: false,
  /** The star rating line under the hero */
  reviewSummary: false,
  /** The experience line under the hero and on the About page */
  experience: false,
}
