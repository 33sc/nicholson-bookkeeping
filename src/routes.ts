/**
 * ROUTES
 * Every route is prerendered to /<path>/index.html at build time.
 * `module` must match the file path used in `load` (used for preloading).
 */
import type { ComponentType } from 'react'
import { services } from '@/content/services'
import { audiencePages } from '@/content/audiences'

export interface Crumb {
  name: string
  path: string
}

export interface RouteDef {
  path: string
  module: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  load: () => Promise<{ default: ComponentType<any> }>
  props?: Record<string, unknown>
  title: string
  description: string
  /** Header colour scheme at the top of the page */
  theme: 'dark' | 'light'
  crumbs?: Crumb[]
  kind?: 'home' | 'service' | 'audience' | 'about' | 'faq' | 'contact' | 'page' | 'notFound'
  noindex?: boolean
  sitemapPriority?: number
}

const home: Crumb = { name: 'Home', path: '/' }
const servicesCrumb: Crumb = { name: 'Services', path: '/services/' }
const whoCrumb: Crumb = { name: 'Who I help', path: '/who-i-help/' }

const loadService = () => import('./pages/ServicePage')
const loadAudience = () => import('./pages/AudiencePage')

export const routes: RouteDef[] = [
  {
    path: '/',
    module: 'src/pages/Home.tsx',
    load: () => import('./pages/Home'),
    title: 'Nicholson Bookkeeping Solutions | Independent Bookkeeping & Tax Support',
    description:
      'Friendly, personal bookkeeping from Jackie Nicholson. Everyday bookkeeping, Self Assessment, VAT returns, payroll and CIS support for sole traders and small businesses, explained in plain English.',
    theme: 'dark',
    kind: 'home',
    sitemapPriority: 1,
  },
  {
    path: '/services/',
    module: 'src/pages/Services.tsx',
    load: () => import('./pages/Services'),
    title: 'Bookkeeping & Tax Services',
    description:
      'Everyday bookkeeping, Self Assessment, VAT returns, payroll, CIS support and catch-up bookkeeping from Jackie Nicholson, an independent bookkeeper you deal with directly.',
    theme: 'light',
    crumbs: [home, servicesCrumb],
    sitemapPriority: 0.9,
  },
  ...services.map<RouteDef>((s) => ({
    path: `/services/${s.slug}/`,
    module: 'src/pages/ServicePage.tsx',
    load: loadService,
    props: { slug: s.slug },
    title: s.seo.title,
    description: s.seo.description,
    theme: 'light',
    kind: 'service',
    crumbs: [home, servicesCrumb, { name: s.name, path: `/services/${s.slug}/` }],
    sitemapPriority: 0.8,
  })),
  {
    path: '/who-i-help/',
    module: 'src/pages/WhoIHelp.tsx',
    load: () => import('./pages/WhoIHelp'),
    title: 'Who I Help: Sole Traders, Small Businesses & Construction',
    description:
      'Bookkeeping that fits the way you work. Support for individuals, sole traders, small businesses, contractors and subcontractors from Jackie Nicholson.',
    theme: 'dark',
    crumbs: [home, whoCrumb],
    sitemapPriority: 0.8,
  },
  ...audiencePages.map<RouteDef>((a) => ({
    path: `/who-i-help/${a.slug}/`,
    module: 'src/pages/AudiencePage.tsx',
    load: loadAudience,
    props: { slug: a.slug },
    title: a.seo.title,
    description: a.seo.description,
    theme: 'light',
    kind: 'audience',
    crumbs: [home, whoCrumb, { name: a.navLabel, path: `/who-i-help/${a.slug}/` }],
    sitemapPriority: 0.7,
  })),
  {
    path: '/about/',
    module: 'src/pages/About.tsx',
    load: () => import('./pages/About'),
    title: 'About Jackie Nicholson, Independent Bookkeeper',
    description:
      'Meet Jackie Nicholson, the bookkeeper behind Nicholson Bookkeeping Solutions. Personal, plain-English support for individuals, sole traders and small businesses.',
    theme: 'light',
    kind: 'about',
    crumbs: [home, { name: 'About Jackie', path: '/about/' }],
    sitemapPriority: 0.8,
  },
  {
    path: '/support-finder/',
    module: 'src/pages/SupportFinderPage.tsx',
    load: () => import('./pages/SupportFinderPage'),
    title: 'Support Finder: Which Bookkeeping Services Do I Need?',
    description:
      'Answer four quick questions to see which bookkeeping services might suit you. No email address needed, and nothing is sent until you choose to contact Jackie.',
    theme: 'dark',
    crumbs: [home, { name: 'Support finder', path: '/support-finder/' }],
    sitemapPriority: 0.6,
  },
  {
    path: '/faqs/',
    module: 'src/pages/Faqs.tsx',
    load: () => import('./pages/Faqs'),
    title: 'Bookkeeping FAQs',
    description:
      'Answers to common questions about bookkeeping, Self Assessment, VAT, payroll, CIS and getting started with Jackie Nicholson.',
    theme: 'light',
    kind: 'faq',
    crumbs: [home, { name: 'FAQs', path: '/faqs/' }],
    sitemapPriority: 0.6,
  },
  {
    path: '/contact/',
    module: 'src/pages/Contact.tsx',
    load: () => import('./pages/Contact'),
    title: 'Contact Jackie Nicholson',
    description:
      'Get in touch with Jackie Nicholson about bookkeeping, Self Assessment, VAT, payroll or CIS. Call 07729 028009, email or send a message. You don’t need to have everything organised first.',
    theme: 'light',
    kind: 'contact',
    crumbs: [home, { name: 'Contact', path: '/contact/' }],
    sitemapPriority: 0.7,
  },
  {
    path: '/privacy-policy/',
    module: 'src/pages/Privacy.tsx',
    load: () => import('./pages/Privacy'),
    title: 'Privacy Policy',
    description: 'How Nicholson Bookkeeping Solutions handles the information you share through this website.',
    theme: 'light',
    crumbs: [home, { name: 'Privacy policy', path: '/privacy-policy/' }],
    sitemapPriority: 0.2,
  },
]

export const notFoundRoute: RouteDef = {
  path: '/404/',
  module: 'src/pages/NotFound.tsx',
  load: () => import('./pages/NotFound'),
  title: 'Page not found',
  description: 'Sorry, this page could not be found.',
  theme: 'dark',
  kind: 'notFound',
  noindex: true,
}

export function normalisePath(pathname: string): string {
  let p = pathname.split(/[?#]/)[0] || '/'
  if (p.endsWith('/index.html')) p = p.slice(0, -10)
  if (!p.endsWith('/')) p += '/'
  return p
}

export function matchRoute(pathname: string): RouteDef {
  const p = normalisePath(pathname)
  return routes.find((r) => r.path === p) ?? notFoundRoute
}
