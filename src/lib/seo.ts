/**
 * Builds the <head> tags for each prerendered page: title, description,
 * canonical, Open Graph, Twitter, icons and JSON-LD structured data.
 * Server/build-time only (imported by entry-server.tsx).
 */
import { site, features } from '@/config/site'
import type { RouteDef } from '@/routes'
import { serviceBySlug, type ServiceSlug } from '@/content/services'
import { faqs } from '@/content/faqs'
import { testimonials } from '@/content/trust'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const abs = (path: string) => `${site.url}${path}`

const BUSINESS_ID = `${site.url}/#business`
const PERSON_ID = `${site.url}/#jackie`
const WEBSITE_ID = `${site.url}/#website`

export interface HeadOptions {
  indexable: boolean
  ogImage: string
  /** Describes the sharing card (scripts/og/cards.mjs) */
  ogImageAlt: string
}

export function fullTitle(route: RouteDef): string {
  if (route.kind === 'home') return route.title
  return `${route.title} | ${site.shortName}`
}

/**
 * The reviews a page actually shows, so review markup never describes
 * content that isn't on the page: up to four on the homepage, a service
 * page's own reviews on that page, and none anywhere else. Mirrors
 * components/sections/Testimonials.tsx.
 */
function visibleReviews(route: RouteDef) {
  if (!features.testimonials) return []
  if (route.kind === 'home') return testimonials.slice(0, 4)
  const slug = route.kind === 'service' ? route.props?.slug : undefined
  if (typeof slug === 'string') return testimonials.filter((t) => t.services?.includes(slug)).slice(0, 4)
  return []
}

function businessSchema(route: RouteDef) {
  const schema: Record<string, unknown> = {
    '@type': ['AccountingService', 'ProfessionalService'],
    '@id': BUSINESS_ID,
    name: site.name,
    url: `${site.url}/`,
    description:
      'Independent bookkeeping and tax support from Jackie Nicholson: everyday bookkeeping, Self Assessment, VAT returns, payroll and CIS support for individuals, sole traders and small businesses.',
    telephone: site.phone.e164,
    email: site.email,
    logo: abs('/images/logo-navy.png'),
    image: abs('/images/jackie-880.webp'),
    founder: { '@id': PERSON_ID },
    knowsAbout: ['Bookkeeping', 'Bank reconciliation', 'Self Assessment', 'VAT returns', 'Making Tax Digital', 'Payroll', 'Construction Industry Scheme'],
  }
  if (site.address) {
    schema.address = { '@type': 'PostalAddress', addressCountry: 'GB', ...site.address }
  }
  if (site.serviceArea.length) {
    schema.areaServed = site.serviceArea.map((name) => ({ '@type': 'Place', name }))
  }
  if (site.social.length) schema.sameAs = site.social.map((s) => s.url)
  const reviews = visibleReviews(route)
  if (reviews.length) {
    // Individual reviews only; no aggregate rating is generated.
    schema.review = reviews.map((t) => ({
      '@type': 'Review',
      reviewBody: t.quote,
      author: { '@type': 'Person', name: t.name },
    }))
  }
  return schema
}

function personSchema() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: site.owner,
    jobTitle: site.ownerRole,
    worksFor: { '@id': BUSINESS_ID },
    image: abs('/images/jackie-880.webp'),
    url: abs('/about/'),
  }
}

function breadcrumbSchema(route: RouteDef) {
  if (!route.crumbs) return null
  return {
    '@type': 'BreadcrumbList',
    itemListElement: route.crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  }
}

export function structuredData(route: RouteDef): Record<string, unknown> {
  const graph: Record<string, unknown>[] = [businessSchema(route), personSchema()]

  const webPage: Record<string, unknown> = {
    '@type': route.kind === 'about' ? 'AboutPage' : route.kind === 'contact' ? 'ContactPage' : route.kind === 'faq' ? 'FAQPage' : 'WebPage',
    '@id': `${abs(route.path)}#webpage`,
    url: abs(route.path),
    name: fullTitle(route),
    description: route.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    inLanguage: 'en-GB',
  }

  if (route.kind === 'home') {
    graph.push({
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${site.url}/`,
      name: site.name,
      publisher: { '@id': BUSINESS_ID },
      inLanguage: 'en-GB',
    })
  }

  const crumbs = breadcrumbSchema(route)
  if (crumbs) webPage.breadcrumb = crumbs

  if (route.kind === 'faq') {
    webPage.mainEntity = faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    }))
  }

  if (route.kind === 'service' && route.props?.slug) {
    const s = serviceBySlug[route.props.slug as ServiceSlug]
    graph.push({
      '@type': 'Service',
      '@id': `${abs(route.path)}#service`,
      name: s.name,
      serviceType: s.name,
      description: s.intro,
      url: abs(route.path),
      provider: { '@id': BUSINESS_ID },
      ...(site.serviceArea.length ? { areaServed: site.serviceArea } : {}),
    })
    webPage.mainEntity = { '@id': `${abs(route.path)}#service` }
  }

  if (route.kind === 'about') webPage.mainEntity = { '@id': PERSON_ID }

  graph.push(webPage)
  return { '@context': 'https://schema.org', '@graph': graph }
}

export function buildHead(route: RouteDef, opts: HeadOptions): string {
  const title = fullTitle(route)
  const canonical = abs(route.path)
  const robots = !opts.indexable || route.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'
  const og = abs(opts.ogImage)
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    route.kind === 'notFound' ? '' : `<link rel="canonical" href="${canonical}" />`,
    `<meta name="theme-color" content="#10243D" />`,
    `<meta name="format-detection" content="telephone=no" />`,
    `<link rel="icon" href="/favicon.ico" sizes="32x32" />`,
    `<link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192" />`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
    `<link rel="manifest" href="/site.webmanifest" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    route.kind === 'notFound' ? '' : `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${og}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:alt" content="${esc(opts.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${og}" />`,
    `<meta name="twitter:image:alt" content="${esc(opts.ogImageAlt)}" />`,
  ]
  if (route.kind !== 'notFound') {
    const json = JSON.stringify(structuredData(route)).replace(/</g, '\\u003c')
    tags.push(`<script type="application/ld+json">${json}</script>`)
  }
  return tags.filter(Boolean).join('\n    ')
}
