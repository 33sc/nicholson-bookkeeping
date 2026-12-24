/**
 * TRUST CONTENT
 * ------------------------------------------------------------------
 * Site copy (commitments, process) lives here. Reviews, credentials, the
 * rating and the experience line are business facts: edit them in
 * src/config/business.ts. They stay hidden until filled in AND switched on
 * in business.ts → publish.
 */
import { business, type Credential as BusinessCredential } from '@/config/business'

export type { Testimonial, CaseStudy, ReviewSummary } from '@/config/business'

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
    text: 'However far behind things are, we’ll work through it together, one step at a time.',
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

export interface Credential extends BusinessCredential {
  kind: 'qualification' | 'membership' | 'software' | 'insurance' | 'registration'
}

export const testimonials = business.testimonials
export const featuredStory = business.featuredStory
export const reviewSummary = business.reviewSummary
export const experience = business.experience

/** All credentials, tagged with their group for the About page. */
export const credentials: Credential[] = [
  ...business.qualifications.map((c) => ({ ...c, kind: 'qualification' as const })),
  ...business.memberships.map((c) => ({ ...c, kind: 'membership' as const })),
  ...business.software.map((c) => ({ ...c, kind: 'software' as const })),
  ...business.insurance.map((c) => ({ ...c, kind: 'insurance' as const })),
  ...business.registrations.map((c) => ({ ...c, kind: 'registration' as const })),
]

/** The marks shown in the homepage trust bar (not insurance or registrations). */
export const trustMarks = credentials.filter((c) => c.kind === 'qualification' || c.kind === 'membership' || c.kind === 'software')
