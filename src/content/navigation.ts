import { features } from '@/config/site'

/** Main navigation (Services has its own dropdown and is added separately). */
export const primaryNav = [
  { label: 'Who I help', href: '/who-i-help/' },
  { label: 'About Jackie', href: '/about/' },
  // "Reviews" only appears once genuine testimonials are switched on.
  ...(features.testimonials ? [{ label: 'Reviews', href: '/#reviews' }] : []),
  { label: 'FAQs', href: '/faqs/' },
]
