/**
 * ABOUT JACKIE: content only Jackie can supply
 * ------------------------------------------------------------------
 * Every block below is EMPTY on purpose and the matching part of the About
 * page stays hidden until it is filled in. Use Jackie's own words and only
 * details she has confirmed. Nothing here is shown on the homepage.
 *
 * Qualifications, memberships, software certifications and the experience
 * statement live in content/trust.ts (they also feed the homepage trust bar)
 * and are switched on in config/site.ts → features.
 *
 * See CLIENT_INFORMATION_NEEDED.md for the questions to ask.
 */

export interface AboutPhoto {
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

export interface AboutValue {
  title: string
  text: string
}

export const about = {
  /**
   * Why Jackie started Nicholson Bookkeeping Solutions, in her own words.
   * One string per paragraph. Shown as "Why I started the business".
   */
  whyStarted: [] as string[],

  /**
   * Professional background: earlier roles, the kinds of businesses she has
   * worked with, training. One string per paragraph. Shown as "My background".
   */
  background: [] as string[],

  /** What matters to Jackie in how she works, as short title + sentence pairs. */
  values: [] as AboutValue[],

  /**
   * Extra genuine photographs (see PHOTOGRAPHY_BRIEF.md), shown as a small
   * gallery. Never stock images or generated pictures of Jackie.
   */
  photos: [] as AboutPhoto[],
}
