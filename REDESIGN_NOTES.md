# Redesign notes: Nicholson Bookkeeping Solutions (2026)

Branch: `redesign/premium-2026`. The live site (`main`) is unchanged until
this branch is reviewed, approved and merged.

- [Phase 2 refinement](#phase-2-refinement)
- [What's included](#whats-included)
- [How to update the site](#how-to-update-the-site)
- [Design decisions](#design-decisions)
- [SEO](#seo)
- [Privacy, forms and analytics](#privacy-forms-and-analytics)
- [Development](#development)
- [QA results](#qa-results)

---

## Phase 2 refinement

A refinement pass on the approved direction: same palette, type, voice,
illustrations, navigation and page structure.

- **Homepage about 26% shorter** (1363 × 936 viewport: 10,260 px → 7,631 px;
  390 px phone: 15,188 px → 12,174 px). Services now start at 1,686 px instead
  of 2,545 px. Achieved by removing duplication, not by shrinking type:
  - the separate commitments strip is merged into the hero reassurances;
  - the Support Finder section is replaced by a prompt under the services;
  - featured services sit side by side, with the other four as an index;
  - Meet Jackie uses a typographic quote instead of a second portrait;
  - How it works and Who I help are tighter; section spacing reduced.
- **Hero:** new introduction, three reassurances on one row, more breathing
  room around the portrait (smaller frame, top-anchored crop, offset on
  tablets) and a caption clear of the teal curve.
- **Trust bar** (`TrustBar`): verified review rating, experience and
  credential marks under the hero reassurances. Renders nothing until real
  details are added and switched on.
- **About page:** clearer purpose, anchored `#how-i-work`, a Working with me
  FAQ block and configurable sections (`src/content/about.ts`).
- **Construction page:** `#contractors` and `#subcontractors` sections; the
  CIS, Bookkeeping and Self Assessment pages link straight to them.
- **Support Finder fixed and refined:** answers are stored separately from
  the enquiry draft and only attached when the visitor arrives from the
  finder; an editable, first-person summary; quicker step transitions;
  visible focus on options. See "Support Finder and enquiry lifecycle" below.
- **Enquiry form:** tick-box services (several allowed) instead of a single
  dropdown; the message becomes optional when finder answers are attached.
- **Typography:** buttons never wrap; labels, legends and definitions use
  pretty wrapping; headings balance.

### Support Finder and enquiry lifecycle

Everything stays in the visitor's own browser (`sessionStorage`) until they
press Send. Nothing is put in the URL apart from a service slug or
`?from=finder`, both removed from the address bar on arrival.

| Key | Holds | Cleared when |
| --- | --- | --- |
| `nbs:finder` | The latest finder answers and summary | The finder is restarted or started again, the visitor removes or forgets them, or the enquiry is sent |
| `nbs:draft` | Name, email, phone, message, ticked services, whether finder answers are attached | The enquiry is sent |

Rules (`initialEnquiry()` in `src/lib/enquiry.ts`):
- Arriving with `?from=finder` attaches the latest answers and ticks the
  recommended services.
- Arriving from an "Ask about X" button ticks **only** X and does not attach
  old finder answers; the form offers "Add my answers" instead.
- Otherwise the visitor's own draft is restored.

Tests: `finder-lifecycle` (31 checks) covers the reviewer's CIS/catch-up
journey, unrelated enquiries, opting out, reloads, a second finder run,
sending without a message and storage being cleared after sending.

---

## What's included

### Pages (18 static HTML pages)

| Route | Purpose |
| --- | --- |
| `/` | Homepage: hero (with reassurances and hidden trust bar), "Sound familiar?", services with a finder prompt, Meet Jackie, (reviews, hidden), Who I help tabs, How it works, FAQs, contact |
| `/services/` | Comparison index: all six services with what's included and who each suits, plus a jump menu |
| `/services/bookkeeping/` · `/self-assessment/` · `/vat-returns/` · `/payroll/` · `/cis-support/` · `/catch-up-bookkeeping/` | One page per service: pains, what's included, who it's for, benefits, process, FAQs, related services |
| `/who-i-help/` | Audience tabs and overview |
| `/who-i-help/sole-traders/` · `/small-businesses/` · `/construction/` | One page per audience (construction has `#contractors` and `#subcontractors`) |
| `/about/` | Working with Jackie, how she works (`#how-i-work`), who she works with, common questions; hidden sections for her story, background, values, credentials and photos |
| `/support-finder/` | Four-question guided finder with a personal summary |
| `/faqs/` | All published FAQs by topic |
| `/contact/` | Contact details and enquiry form |
| `/privacy-policy/` | Privacy policy matching how the site actually works |
| `404` | Custom "page not found" |

Old single-page anchors still work: `/#services`, `/#about`, `/#how-it-works`,
`/#faqs`, `/#contact`, `/#who-we-help`, `/#top`, `/#why-us`.

### Features
- **Services menu** (desktop dropdown and full-screen mobile menu), sticky header
  that adapts to dark and light pages, active-page indication, phone link.
- **"Ask about this service" buttons** tick that service (only that one) on
  the enquiry form. Visitors can tick several services.
- **Support Finder**: 4 questions (question 2 multi-select), progress, back,
  restart, change any answer, keyboard support, a plain-English summary with a
  disclaimer, links to suggested services, and an optional "bring my answers"
  that attaches an editable summary to the enquiry form. Nothing is sent
  anywhere until the visitor submits the form. No email gate. Reachable from
  the Services menu, the homepage services, every service page and the footer.
- **Enquiry form**: inline validation, error summary, loading state,
  duplicate-submit guard, honeypot plus a minimum fill time for spam, error
  recovery with phone/email fallback, success message, privacy note, and a
  reminder not to send bank details or passwords. Works without JavaScript.
- **Who I help tabs** (accessible ARIA tabs; all content visible without JS).
- **FAQ accordions** using native `<details>` (work without JS).
- **Mobile action bar** ("Call Jackie" / "Send a message") that appears after
  scrolling and hides near the form and footer.
- **Testimonials, customer story, review rating, experience and credentials
  systems**, built and hidden.

---

## How to update the site

All business details, switches and content are plain TypeScript files.
Change the file, commit, and Vercel rebuilds automatically.

### Contact details, hours, social links: `src/config/site.ts`
- `phone`, `email`: used everywhere, including the form destination.
  **If the email changes, the FormSubmit inbox must be re-activated** (FormSubmit
  sends a one-time confirmation email to the new address on the first
  submission).
- `social`: add `{ label: 'Facebook', url: 'https://www.facebook.com/…' }`.
- `openingHours`: e.g. `[{ days: 'Monday to Friday', hours: '9am to 5pm' }]`.
- `responseExpectation`: e.g. `'I usually reply within one working day.'`
- `serviceArea`, `address`: only if Jackie wants them published. They also
  feed the search engine data.

Anything left empty (`[]` or `null`) is hidden automatically.

### Feature switches: `src/config/site.ts` → `features`
| Switch | Shows |
| --- | --- |
| `testimonials` | Reviews section, "Reviews" menu item, review schema |
| `credentials` | Credential marks in the hero trust bar and the About page section |
| `reviewSummary` | Review rating line in the hero trust bar (needs `reviewSummary` in `trust.ts`) |
| `experience` | Experience line in the hero trust bar and About caption (needs `experience` in `trust.ts`) |
| `designCredit` | "Website by Southsea Design" in the footer (only with client approval) |

### Testimonials: `src/content/trust.ts`
1. Add approved entries to `testimonials`:
   ```ts
   {
     quote: 'Exactly what the client wrote.',
     name: 'Jane Smith',
     business: 'Smith Plumbing',          // or occupation: 'Self-employed plumber'
     source: 'Google review',
     sourceUrl: 'https://g.co/…',          // optional
     services: ['bookkeeping'],            // optional: also shows on these service pages
   }
   ```
2. Set `features.testimonials = true`.
3. Optional: fill `featuredStory` with a real, approved case study.

Only publish reviews with the client's permission. Never edit a review's
meaning or write one on a client's behalf.

### Credentials and software: `src/content/trust.ts`
Add to `credentials` (`name` exactly as the organisation writes it, `kind`:
`'qualification'`, `'membership'` or `'software'`, optional `detail`, `url`,
and `logo` path under `/public`), then set `features.credentials = true`.
Only add memberships and certifications that are current and verifiable.

### Review rating and experience: `src/content/trust.ts`
- `reviewSummary`: `{ source, rating, count, url }` from a real public
  review profile, then `features.reviewSummary = true`.
- `experience`: one short line Jackie has approved (e.g. "Bookkeeping since
  2012"), then `features.experience = true`.

### About page sections: `src/content/about.ts`
`whyStarted` and `background` (one string per paragraph), `values` (title +
text) and `photos` (genuine photographs only). Each section stays hidden
while its list is empty.

### Services: `src/content/services.ts`
Each service has its name, headline, intro, pains, what's included, who it's
for, benefits, FAQ ids, related audiences and the label used in the form.
`featured: true` puts a service in the two large homepage spreads (keep it to
two). **Do not add prices, rates or packages.**

Adding a new service: add an entry (with a new `slug`), add the slug to the
`ServiceSlug` type at the top of the file, add a glyph in
`src/components/brand/ServiceGlyph.tsx` and an entry in the `phrases` map in
`src/pages/ServicePage.tsx`, then add the route in `src/routes.ts`.

### FAQs: `src/content/faqs.ts`
Add `{ id, group, q, a }`. Questions waiting for Jackie's answers are listed
in `pendingFaqs` (not published). Only publish genuine answers, and avoid
anything that reads as personal tax advice.

### Audiences: `src/content/audiences.ts`
Copy for the Who I help tabs and audience pages.

### Page-specific headings
Each service and audience page has its own "situations" heading, intro and
call-to-action wording, kept in the `phrases` map at the top of
`src/pages/ServicePage.tsx` and `src/pages/AudiencePage.tsx`. Add an entry
there when adding a new service or audience.

### Updating photos
Current files in `public/images/`:
- `jackie-480|720|880.avif|webp`: homepage hero portrait
- `jackie-about-640|880.avif|webp`: landscape crop for the About page
- `jackie-face-240|480.avif|webp`: small circular crop beside the Meet Jackie quote
- `og/default.jpg`: 1200×630 social sharing image

To replace the portrait, export the new photo at the same widths in AVIF and
WebP (e.g. with squoosh.app, quality about 60 for AVIF and 75 for WebP), keep
the same file names, and check the hero crop at mobile and desktop widths.
Per-page social images can be added as `public/images/og/<page>.jpg`
(`home`, `services-bookkeeping`, `about`…); the build picks them up
automatically.

---

## Design decisions

- **Jackie at the centre.** The hero pairs the promise ("Your books in order.
  Your time back.") with a large, art-directed portrait. The photo bleeds to
  the right edge and is cut by a rising curve taken from the logo's swoosh,
  which also carries her name. "Meet Jackie" uses a typographic quote with a
  small circular portrait, so the photograph isn't repeated at full size, and
  the About page uses a separate landscape crop.
- **Brand kept, refined.** Logo untouched. Palette from the brief: Midnight
  Navy `#10243D`, Deep Navy `#192F4D`, Signature Teal `#2AA79B`, Deep Teal
  `#0F766E` for buttons (white text passes AA), Soft Mint `#E5F4F1`, Warm Ivory
  `#FAF9F6`, Slate `#475569`, Soft Border `#DFE7E6`. Teal is used sparingly as
  an accent, never as a large gradient.
- **Typography.** Newsreader (display, with italic teal accents for the
  emotional half of each headline) and DM Sans (body), self-hosted and
  subset. Fluid sizes: hero up to 78px, section headings 44–56px, body
  17–19px. Dancing Script removed.
- **Motifs from the logo.** The swoosh curve, three ascending bars (used as
  bullets, the finder progress and list markers) and a rising line in "How it
  works" where each step sits higher than the last. A small family of
  original line illustrations (navy line, mint fill, teal swoosh) replaces
  stock imagery.
- **Varied rhythm, no templates.** Each section uses a different structure:
  a split problem list with a reassurance panel, paired service cards with an
  index list and finder prompt, a typographic quote, tabs on navy, a rising
  timeline, a split FAQ, a two-tone contact block. No
  bento grids, no repeated three-card rows, no blobs or glassmorphism.
- **Empathy before selling.** "Sound familiar?" names the real situations
  (receipts piling up, weekends lost, embarrassment) before services appear,
  followed by "You're certainly not alone."
- **Conversion without pressure.** One primary action everywhere ("Speak to
  Jackie"), phone always one tap away, service-aware enquiry buttons, and a
  Support Finder for visitors who aren't sure what they need. Each page ends
  with a single call to action (the footer only adds its own on pages that
  have none). Buttons follow one rule: Deep Teal with white text on light
  backgrounds, Signature Teal with navy text on navy.
- **No two inner pages alike.** Every service and audience page has its own
  headings and closing line, and the homepage process timeline isn't repeated
  on them.
- **Honest by default.** No prices, no invented stats, reviews, credentials,
  locations, response times or guarantees. Components for these exist and
  stay hidden until real information is supplied.
- **Motion.** CSS-first: gentle fade-up reveals, a line that draws itself, a
  scaling swoosh. Everything is visible without JavaScript and all motion is
  removed for visitors who prefer reduced motion.

---

## SEO

- **Static HTML for every page** (prerendered at build time), so search
  engines and social previews see full content without running JavaScript.
- Unique `<title>` and meta description per page, canonical URLs on the
  production domain (`https://www.nicholsonbookkeepingsolutions.co.uk`),
  Open Graph and Twitter cards with a branded 1200×630 image.
- **Structured data (JSON-LD):** `AccountingService` (name, owner, phone,
  email, URL, logo; address, area served and hours only once supplied),
  `Person` for Jackie, `WebSite`, `BreadcrumbList` on inner pages, `Service` on
  service pages, `FAQPage` where FAQs are shown, and reviews only when
  genuine testimonials are switched on.
- Visible breadcrumbs on inner pages; one `<h1>` per page; descriptive link
  text.
- `sitemap.xml` (all indexable pages) and `robots.txt` are generated at build.
- Favicons, Apple touch icon and web manifest.
- Redirects in `vercel.json` for likely old URLs (`/privacy`, `/who-we-help`,
  `/how-it-works`…).
- **No location is claimed.** Once Jackie confirms where she works, add it to
  `serviceArea` (and the copy) for local search.

### Preview vs production indexing
Pages are indexable only when `VERCEL_ENV=production` (or
`SITE_INDEXABLE=true`). Every other build, including Vercel preview
deployments, gets `<meta name="robots" content="noindex, nofollow">` and a
`robots.txt` of `Disallow: /`, so the preview never competes with the live
site. Set `SITE_INDEXABLE=false` to force noindex even in production.

---

## Privacy, forms and analytics

- The form posts to **FormSubmit**, the same service the current site uses,
  so enquiries keep arriving in the same inbox. Payload: name, email, phone
  (optional), service, message and, only if the visitor ticks the box, their
  Support Finder summary.
- No cookies. sessionStorage holds only the chosen service and (if the
  visitor opts in) the finder summary, and clears when the tab closes.
- Fonts are self-hosted, so there are no calls to Google.
- **Analytics hooks** (`src/lib/analytics.ts`) fire local events for key
  actions (CTA clicks, phone/email clicks, finder steps, form start, success,
  error) but nothing is sent: `analytics.enabled` is `false`. Event values are
  sanitised (anything that looks like an email is dropped). To connect a
  provider: update the privacy policy, add consent if it sets cookies, set
  `enabled: true`, and register `window.nbsAnalyticsProvider`. Never send
  form contents.

---

## Development

```bash
npm install
npm run dev        # local dev server (client-rendered)
npm run build      # type-check, build, server-render and prerender all pages into dist/
npm run preview    # serve dist/ locally
npm run lint
```

Structure:

```
src/
  config/site.ts           business details, feature switches, form backend
  content/                 services, faqs, audiences, trust, navigation
  pages/                   one component per page type
  components/
    layout/                header, mobile menu, footer, mobile action bar
    sections/              homepage and shared page sections
    finder/                Support Finder
    forms/                 enquiry form
    brand/                 logo, swoosh, bars, service glyphs
    illustrations/         original SVG illustration set
    ui/                    icons, links, breadcrumbs, reveal controller
  lib/                     seo, enquiry (sessionStorage), analytics
  routes.ts                every route with title, description and breadcrumbs
scripts/prerender.mjs      writes static HTML, sitemap, robots, manifest
```

---

## QA results

Measured on the built site served locally (with compression, as Vercel
serves it), after the Phase 2 refinement. Results on the Vercel preview may
differ slightly.

**Lighthouse 12** (production-mode build, so SEO is measured as it will be
live; the preview itself is deliberately noindexed):

| Page | Mobile (Perf / A11y / BP / SEO) | Desktop |
| --- | --- | --- |
| Home | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Services | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| CIS Support | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Construction | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| About | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Support Finder | 96 / 100 / 100 / 100 | 99 / 100 / 100 / 100 |
| Contact | 100 / 100 / 100 / 100 | 99 / 100 / 100 / 100 |

Mobile LCP 1.7–2.4 s (simulated slow 4G), desktop LCP 0.5–0.8 s,
CLS ≤ 0.003, TBT ≤ 60 ms. Mobile performance varies by a few points between
runs (simulated throttling).

**Accessibility:** axe-core (WCAG 2.0/2.1/2.2 A and AA plus best practice):
0 violations on all 18 pages. Keyboard: skip link, visible focus (including
finder options), services menu (Enter/Escape), tabs (arrow keys, Home, End;
inactive panels hidden from assistive technology), finder focus management,
form error summary with focus. One `h1` per page and no skipped heading
levels.

**Responsive:** no horizontal overflow or clipped text on any page at 320,
360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 px (180 page/width
combinations). Typography sweep at 320–1363 px: no wrapping buttons or
navigation links; remaining short last lines are in long headings at 320 px
only.

**Links and metadata:** all 53 internal links and anchors resolve; every page
has a unique title, a description of 160 characters or fewer, a canonical
URL, an Open Graph image and structured data (FAQPage, AboutPage,
ContactPage and Service where relevant). No location or service area is
published. `robots.txt`, `sitemap.xml`, the 404 page and trailing-slash
redirects behave as expected. No console errors or warnings on any page.

**Progressive enhancement:** with JavaScript off, all content is visible,
tabs show every panel, FAQs open, the form posts directly to FormSubmit
(tick-box services included) and the finder page shows a contact fallback.
With reduced motion, nothing animates and nothing starts hidden.

**User journeys (55 automated checks) and finder lifecycle (31 checks), all
passing:** sole trader months behind (desktop), CIS contractor (mobile),
small business payroll (keyboard only, including failed submission and
retry), individual Self Assessment (tabs), bookkeeping novice (FAQ → finder
→ enquiry with answers), "speak to Jackie" (validation, triple-click submit
sends once, analytics events contain no personal data), mobile Support
Finder, and the answer lifecycle described above. All form tests used an
intercepted FormSubmit endpoint: no real enquiries were sent.
