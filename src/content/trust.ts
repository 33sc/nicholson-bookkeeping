/**
 * TRUST CONTENT: commitments, process, testimonials, credentials.
 * ------------------------------------------------------------------
 * Testimonials and credentials are EMPTY on purpose. The components that
 * display them stay hidden until genuine, approved content is added here
 * AND the matching flag in src/config/site.ts is switched on.
 */

/** Service commitments, shown on the About page ("What you can count on"). */
export const commitments = [
  {
    title: 'Direct access to Jackie',
    text: 'You’ll always deal with me, not a call centre or a team you’ve never met.',
  },
  {
    title: 'Plain-English communication',
    text: 'Your finances explained clearly, without the jargon.',
  },
  {
    title: 'Support with overdue books',
    text: 'However far behind things are, we can start from where you are.',
  },
  {
    title: 'Personal bookkeeping support',
    text: 'I take the time to understand how you work before recommending anything.',
  },
]

/**
 * How it works. Wording from the brief. Details such as how records are
 * shared are listed for confirmation in CLIENT_INFORMATION_NEEDED.md.
 */
export const processSteps = [
  {
    title: 'Tell me about your business',
    text: 'A friendly chat about how you manage things now and where you’d like support.',
  },
  {
    title: 'Agree on the right support',
    text: 'I’ll explain what I recommend and what’s included before we start.',
  },
  {
    title: 'Get everything organised',
    text: 'We’ll set up a simple way for you to share the records I need.',
  },
  {
    title: 'Enjoy ongoing support',
    text: 'I’ll look after the agreed work and keep you informed along the way.',
  },
]

export interface Testimonial {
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
  /** Service slugs this review relates to, to show it on those pages */
  services?: string[]
}

/** Approved testimonials only. Leave empty until Jackie supplies them. */
export const testimonials: Testimonial[] = []

export interface CaseStudy {
  title: string
  challenge: string
  work: string
  outcome: string
  quote?: Testimonial
}

/** A future featured customer story. Leave null until genuine and approved. */
export const featuredStory: CaseStudy | null = null

export interface Credential {
  /** Groups the item on the About page and in the homepage trust bar */
  kind: 'qualification' | 'membership' | 'software'
  /** e.g. 'Association of Accounting Technicians' */
  name: string
  /** e.g. 'Licensed member' – exactly as the organisation describes it */
  detail?: string
  /** Path under /public to an approved logo file */
  logo?: string
  url?: string
}

/** Verified memberships, qualifications and software certifications only. */
export const credentials: Credential[] = []

/**
 * A verified review rating, e.g. from Google Business Profile. Only add the
 * figures exactly as the source shows them, with a link to the source.
 * Shown in the homepage trust bar when features.reviewSummary is on.
 */
export interface ReviewSummary {
  /** e.g. 'Google' */
  source: string
  /** e.g. 5 or 4.9, out of 5 */
  rating: number
  /** Number of reviews the rating is based on */
  count: number
  url: string
}

export const reviewSummary: ReviewSummary | null = null

/**
 * A confirmed experience statement in Jackie's words, e.g. 'Bookkeeping
 * since 2009'. Shown in the homepage trust bar and on the About page when
 * features.experience is on.
 */
export const experience: string | null = null
