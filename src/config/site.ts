/**
 * SITE CONFIGURATION
 * ------------------------------------------------------------------
 * Fixed site settings. Business details (phone, email, hours, profiles,
 * areas, credentials, reviews…) are edited in src/config/business.ts and
 * flow through here, so components keep importing `site` and `features`.
 */
import { business, publish } from '@/config/business'

export type { OpeningHours } from '@/config/business'

export interface SocialProfile {
  label: string
  url: string
}

const social: SocialProfile[] = [
  ...(business.facebookUrl ? [{ label: 'Facebook', url: business.facebookUrl }] : []),
  ...(business.googleBusinessProfileUrl ? [{ label: 'Google', url: business.googleBusinessProfileUrl }] : []),
  ...business.otherProfiles,
]

export const site = {
  name: 'Nicholson Bookkeeping Solutions',
  shortName: 'Nicholson Bookkeeping',
  owner: 'Jackie Nicholson',
  ownerRole: 'Founder & Bookkeeper',

  /** Canonical production URL (no trailing slash). */
  url: 'https://www.nicholsonbookkeepingsolutions.co.uk',

  phone: business.phone,
  email: business.email,
  /** Verified profiles only (built from business.ts) */
  social,
  address: business.address,
  serviceArea: business.serviceArea,
  openingHours: business.openingHours,
  responseExpectation: business.responseExpectation,
  workingArrangements: business.workingArrangements,

  /** Signature line under Jackie's letters. */
  signoff: 'Jackie Nicholson',
}

/**
 * FEATURE FLAGS
 * The content switches live in business.ts → publish.
 */
export const features = {
  ...publish,
  /**
   * "Website by Southsea Design Co." band at the foot of every page (waves, studio logo, link to
   * southseadesign.co; components/layout/SouthseaFooter.tsx). On since launch (24 December 2026).
   * false puts a plain copyright line back in its place.
   */
  designCredit: true,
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
