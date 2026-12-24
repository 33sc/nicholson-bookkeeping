# Redesign notes: Nicholson Bookkeeping Solutions (2026)

Branch: `redesign/premium-2026`. The live site (`main`) is unchanged until
this branch is reviewed, approved and merged.

- [Phase 5 final polish and pre-launch quality control](#phase-5-final-polish-and-pre-launch-quality-control)
- [Phase 4 final pre-launch refinement](#phase-4-final-pre-launch-refinement)
- [Phase 3 polish and pre-launch QA](#phase-3-polish-and-pre-launch-qa)
- [Phase 2 refinement](#phase-2-refinement)
- [What's included](#whats-included)
- [How to update the site](#how-to-update-the-site)
- [Design decisions](#design-decisions)
- [SEO](#seo)
- [Privacy, forms and analytics](#privacy-forms-and-analytics)
- [Development](#development)
- [QA results](#qa-results)

Related documents: `CONTENT_HANDOVER.md` (updating business information),
`PRE_LAUNCH_CHECKLIST.md`, `CLIENT_INFORMATION_NEEDED.md`,
`JACKIE_CONTENT_CHECKLIST.md`, `PHOTOGRAPHY_BRIEF.md`.

---

## Phase 5 final polish and pre-launch quality control

No redesign: typography, colours, photography, page structure and the
desktop layout are unchanged (an automated pixel comparison of the desktop
hero at 1440, 1280 and 1024 px is identical). Work was limited to large
text, the mobile hero, mobile length, the mobile menu and contact copy.

- **Large text (WCAG 1.4.4 and 1.4.10).** At 150% and 200% phone text, every
  page used to scroll sideways (0 of 270 page × width × text-size
  combinations passed). Now all 270 pass. Breakpoints are in `em`, so they
  follow the visitor's text size. When the text is very large for the screen
  (below 20em wide, e.g. a 390 px phone at 200%), a `narrow:` Tailwind
  variant and one CSS block (`src/styles/index.css`, "Very narrow for the
  chosen text size") switch to px gutters, cap card padding, stack icons and
  arrows above text, step headings down slightly and hyphenate long heading
  words. At normal text sizes this only applies below 320 px. The header
  wraps onto a second row instead of overflowing. The hero headline, which
  is sized to its column, grows with the visitor's text size in this mode
  (before, it stayed small while the body text grew). Nothing uses
  `overflow-x: hidden` or overrides the visitor's font size. `src/lib/softHyphens.tsx` adds soft hyphens to
  "Bookkeeping" and "Straightforward" in page headings, because browsers
  won't hyphenate capitalised words.
- **Mobile hero.** Four versions were compared at 390 × 844 and 375 × 812.
  The chosen one tightens spacing so Jackie's photo shows on the first screen
  (267 px of it at 390 × 844, was 47 px), keeps the full headline and both
  buttons, and moves the three reassurances beneath the photo. Rejected: a
  text link instead of the second button (only 16 px more, demotes "Explore
  services"), and reassurances above the photo (photo 83 px lower).
- **Mobile homepage.** 14.4 → 13.6 screens at 390 × 844 by removing
  repetition: a paragraph in Jackie's introduction that repeated "Who I
  help", the intro line of "How it works", and (on phones, homepage only) the
  "Services that may help" column in the Who I help tabs. No service, FAQ or
  search-engine text was removed. Section spacing was kept.
- **Mobile menu.** "Speak to Jackie" is pinned to the bottom of the menu
  (static in very short landscape screens), with the phone and email below
  it and safe-area padding for the iPhone home indicator. The menu scrolls on
  its own (`overscroll-contain`) while the page behind stays still, focus is
  trapped, and closing (Escape or Close) returns focus to Menu without moving
  the page. (Since launch the page is held still by touch and wheel handlers
  rather than `overflow: hidden` on `html` and `body`; see "After launch".)
  The call bar hides at the contact form
  and footer, is not rendered on /contact/ or /support-finder/, and is
  hidden on screens shorter than 34em (landscape, or very large text).
- **Contact.** Form introduction: "Not sure what you need? Just tell me a
  little about your situation and we can work it out together." Services
  hint: "Choose any that apply. “Not sure yet” is fine too." Removal notice:
  "Your answers have been removed." plus, when relevant, "Anything you ticked
  yourself is still selected." or "You can choose your services above." (the
  removal logic is unchanged). Email addresses (`EmailText`) break at the @
  first, and only between the words of the name when the name itself is too
  wide, with the domain then on its own line.
- **Consistency pass.** FAQ questions use `text-wrap: balance` and intro
  paragraphs `text-wrap: pretty`: no heading, intro or FAQ question ends with
  a single word on its own line at 1440, 1024, 390 or 375 px.
- **Performance fix:** the homepage photo preload now asks for the same
  size as the photo itself, so phones download it once (mobile Lighthouse 88
  → 98–99 after the photo moved onto the first screen; see "QA results").
- **Kept on purpose:** section spacing (64 px on phones), the empathy
  "You're certainly not alone" card, the featured service cards, the
  homepage quote, and the "Not sure what you need?" support-finder card (it
  is about five screens from the form's similar line).
- **Client content.** `JACKIE_CONTENT_CHECKLIST.md` is now a short,
  non-technical checklist written to Jackie; the technical mapping of each
  item is in `CONTENT_HANDOVER.md`. The hidden content slots were re-tested
  with every slot filled with labelled test content (never committed): all
  270 overflow combinations still pass.

---

## Phase 4 final pre-launch refinement

No redesign: typography, colours, hero, photography, navigation and page
structure are unchanged. One behaviour change, one accessibility fix and one
structured-data fix.

- **Support finder: requests versus recommendations.** The finder now keeps
  what the visitor asked for (`requested`) separate from what it suggests.
  When answers are brought to the form, only the services the visitor chose
  are ticked; choosing "I'm not sure" ticks only "Not sure yet / general
  question". Suggestions stay in the written summary ("The support finder
  suggested … as a possible starting point."), and only when they add to what
  was asked. Removing the answers unticks only the boxes they ticked
  (`finderServices`); anything the visitor ticked or changed themselves stays,
  and the form says what was removed (visibly and to screen readers). Adding
  answers to a form where the visitor has already ticked services leaves those
  ticks alone. Question 3 now reads "How do you keep your records at the
  moment?", and the reassurance notes match the answers given (the "however
  far behind" note appears only for catch-up). Not bringing the answers now
  links to a plain `/contact/#enquiry`.
- **Accessibility:** the "Your answers" list on the finder results is now a
  valid definition list (found by an axe check of the results state; it had
  been invalid since Phase 2). No visual change.
- **Structured data:** reviews, once published, are marked up only on the
  pages that show them (the homepage and the matching service page).
- **Client content:** `JACKIE_CONTENT_CHECKLIST.md` lists the 12 items to ask
  Jackie for, in priority order, with where each appears. A temporary copy of
  the site filled with test content (never committed) confirmed every slot
  fits the existing design at 1440 and 390 px.

---

## Phase 3 polish and pre-launch QA

A polish and quality pass. Typography, palette, hero composition and page
structure are unchanged; no sections or features were added.

- **One file for business information:** `src/config/business.ts` holds
  every fact about Jackie and the business (contact details, hours, working
  arrangements, profiles, biography, credentials, reviews) plus the
  `publish` switches. `src/config/site.ts`, `content/trust.ts` and
  `content/about.ts` now read from it. See `CONTENT_HANDOVER.md`.
- **Copy:** tightened throughout. A "What happens next" panel in the contact
  section, a plain-English line under the form, and an ICO line in the
  privacy policy that appears only once a registration number is supplied.
- **Sharing cards:** a 1200×630 card for each page (16, generated from
  `scripts/og/`), with alt text in `og:image:alt` and `twitter:image:alt`.
- **Print styles:** pages print as clean single-column documents: navigation,
  form, mobile bar and decoration hidden, FAQs opened, dark sections printed
  on white, contact details in the footer line.
- **Art direction fixes:** the FAQ page no longer ends with two calls to
  action; audience-page service cards give the summary the full width on
  phones.
- **Support finder:** edits to transferred answers are kept if the visitor
  detaches and re-adds them (`updateFinderSummary()`).
- **Privacy:** nothing is written to the browser just for visiting a page.
  The enquiry draft is stored only once the visitor starts an enquiry
  (types, ticks a service, or arrives from a service or finder link).
- **Accessibility and text size:** breakpoints are in `em` and the header
  height in `rem`, so the layout adapts when visitors enlarge text in their
  browser settings. On screens 480 px wide or less, buttons may wrap to a
  balanced second line rather than overflow (previously three buttons
  overflowed their containers by 9–31 px at 320 px). Touch targets of at least
  24 px; the menu's Escape key returns focus to the menu button; one heading
  level fixed on the contact page.
- **SEO:** nine titles shortened to fit search results; headings unchanged.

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
- **Typography:** buttons don't wrap at standard text sizes (Phase 3 allows a
  balanced wrap on screens of 480 px or less, for enlarged text); labels,
  legends and definitions use pretty wrapping; headings balance.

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

### Business information: `src/config/business.ts`
Contact details, opening hours, reply times, working arrangements, service
area, online profiles, experience, biography, values, photographs,
credentials, ICO number, reviews and the `publish` switches all live in this
one file. Anything left empty (`[]` or `null`) is hidden automatically.
**`CONTENT_HANDOVER.md` explains every setting, where it appears and how to
switch each hidden section on.**

If the email changes, the FormSubmit inbox must be re-activated (FormSubmit
sends a one-time confirmation email to the new address on the first
submission).

### Other switches: `src/config/site.ts`
- `features.designCredit`: the "Website by Southsea Design Co." band at the
  foot of every page (see "After launch"). On since launch; `false` puts a
  plain copyright line back in its place.
- `analytics`: off. See "Privacy, forms and analytics".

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
- `og/*.jpg`: 1200×630 sharing cards, one per page (`default.jpg` is the
  homepage and fallback)

To replace the portrait, export the new photo at the same widths in AVIF and
WebP (e.g. with squoosh.app, quality about 60 for AVIF and 75 for WebP), keep
the same file names, and check the hero crop at mobile and desktop widths.
Sharing cards are generated from `scripts/og/cards.mjs` with
`node scripts/og/generate.mjs` (see `CONTENT_HANDOVER.md`). The cards include
the hero portrait, so regenerate them after replacing it. The build matches
`public/images/og/<page>.jpg` to each page (`services-payroll` for
`/services/payroll/`) and falls back to `default.jpg`.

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
- No cookies and no localStorage. sessionStorage holds the enquiry draft
  (only once the visitor starts an enquiry) and, if the visitor chooses to
  bring them, their finder answers; both clear when the enquiry is sent or the
  tab closes. Visiting pages stores nothing.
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
  config/business.ts       every business detail and the publish switches
  config/site.ts           fixed site settings, design credit, form backend, analytics
  content/                 services, faqs, audiences, trust, navigation
  pages/                   one component per page type
  components/
    layout/                header, mobile menu, footer, Southsea Design Co. band,
                           mobile action bar
    sections/              homepage and shared page sections
    finder/                Support Finder
    forms/                 enquiry form
    brand/                 logo, swoosh, bars, service glyphs
    illustrations/         original SVG illustration set
    ui/                    icons, links, breadcrumbs, reveal controller
  lib/                     seo, enquiry (sessionStorage), analytics
  routes.ts                every route with title, description and breadcrumbs
scripts/prerender.mjs      writes static HTML, sitemap, robots, manifest
scripts/og/                sharing card template and generator
```

---

## QA results

Measured at the end of Phase 5 (24 December 2026) on the built site served
locally (with compression, as Vercel serves it). All form tests used an
intercepted FormSubmit endpoint, or one that could not be reached: no real
enquiries were sent. Results on the Vercel preview may differ slightly.

**Lighthouse 12** (production-mode build, so SEO is measured as it will be
live; the preview itself is deliberately noindexed):

| Page | Mobile (Perf / A11y / BP / SEO) | Desktop |
| --- | --- | --- |
| Home | 99 / 100 / 100 / 100 | 99 / 100 / 100 / 100 |
| Services | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Everyday Bookkeeping | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| CIS Support | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| About | 100 / 100 / 100 / 100 | 99 / 100 / 100 / 100 |
| Who I help | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Support Finder | 96 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Contact | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

Mobile LCP 1.7–2.4 s (simulated slow 4G), desktop LCP 0.4–0.8 s, CLS ≤
0.003, TBT ≤ 46 ms. Performance varies by a few points between runs
(simulated throttling on a shared machine). One real problem was found and
fixed in Phase 5: with Jackie's photo now on the first phone screen, it
became the largest element, and the homepage preload (`scripts/prerender.mjs`)
asked for a different size from the image itself, so phones downloaded the
photo twice and mobile scored 88 (LCP 3.8 s). The preload now matches the
image's `sizes` exactly; three runs scored 99, 99 and 98 (LCP 1.9–2.1 s). The
mismatch dated from the first redesign commit.

**Large text (Phase 5, WCAG 1.4.4 and 1.4.10):** all 18 pages, including the
404 page, at 320, 375, 390, 430 and 768 px and at 100%, 150% and 200% browser
text size: 270 of 270 combinations with no sideways scrolling, the header and
Menu button on screen, the menu usable and no clipped text (0 of 270 before
Phase 5). The same 270 pass with every hidden content slot filled with test
content. Email addresses checked in 114 places (5 widths × 3 text sizes). Text
size was emulated: Chromium's default-font-size setting (the equivalent of
the browser's text-size preference) and Firefox's default font size.

**Browsers and devices:** Chromium (Playwright) for every suite above.
Firefox 162 (14 checks) and WebKitGTK 2.52 (10 checks: the open-source engine
Safari is built on, in a Linux browser) via WebDriver: every route at 390 ×
844, 320 × 568 and 1440, the menu (open, focus, scroll lock, Escape), the
support finder handover, the removal message, form validation and the email
address at 320 px; Firefox also at 150% and 200% text. These are desktop
engines on Linux; phone widths were emulated in a frame, and WebKit was
tested at 100% text only. **Not yet tested on real phones, or in Safari on
iOS or macOS** (see `PRE_LAUNCH_CHECKLIST.md`, section 3).

**Build and dependencies:** no build warnings, type errors or lint errors.
JavaScript: 85 KB gzipped shared bundle (React and the app shell) plus 0.4–6 KB
per page; CSS 12 KB gzipped; three self-hosted WOFF2 fonts (136 KB). Two
production dependencies (React and React DOM); `npm audit` reports 0
vulnerabilities.

**Support finder regression (61 checks):** every business type × service
combination, "not sure" for each type, all six services, mutual exclusivity
of "not sure", empty-selection error, ambiguous combinations (individual +
payroll or VAT, limited company + Self Assessment, sole trader + CIS,
contractor + VAT), CIS and limited-company notes, Back / Change / Start
again, refresh mid-finder, browser back and forward, transfer surviving a
refresh, editing and clearing transferred answers, unrelated enquiries,
mocked failures (500, network abort, FormSubmit error) with retry, payload
contents and storage clearing. Plus **finder lifecycle (31)**, **user
journeys (55)**, **requests versus recommendations (46)**: explicit choices,
"I'm not sure", suggestions kept out of the ticks, removing answers with
manual ticks kept, changing and removing answers, coming back to the form
separately, refresh and back/forward, and no request sent before submit; and
**form validation (37)**: required fields, email format, error summary and
focus, honeypot, minimum fill time, mocked FormSubmit success, failure,
`success: false` (shown as an error, never a false success) and retry.

**Mobile (35 checks):** no horizontal overflow or clipped text across 18
pages at 320, 375, 390, 430, 768, 1024, 1363, 1440 and 1920 px (162
combinations); touch targets at least 24 × 24 px; hero heading and call to
action above the fold at 320 × 568, 375 × 667, 390 × 844 and 430 × 932; menu
(44 px button, focus trap, scroll lock, Escape returns focus); mobile call
bar (appears after scrolling, 48 px buttons, hides near the footer and while
typing, absent on contact and finder); anchors clear the sticky header;
form keyboards, autocomplete, 16 px inputs; safe-area padding; zoom allowed.

**Accessibility:** axe-core (WCAG 2.0/2.1/2.2 A and AA plus best practice):
0 violations on all 18 pages at 1280 and 375 px, and in five interactive
states (finder question, finder results, form with answers, answers removed,
validation errors) at both widths. 25 further checks: browser
text size 150% and 200% at 1280 and 768 px, and 150% on a 390 px phone,
without overflow (1.4.4); reflow at 320 and 640 px (1.4.10); text spacing
(1.4.12); reduced motion; skip link; visible and unobscured focus (2.4.11);
tabs (arrow keys, Home, End, roving tabindex); FAQs by keyboard; form error
summary focus and field descriptions. One `h1` per page and no skipped
heading levels.

**SEO (28 checks, on both the preview and a production-mode build):** unique
titles of 30–65 characters and descriptions of 70–160; `lang="en-GB"`;
canonical production URLs; noindex on every preview page and indexable in
production; 404 always noindex; robots.txt and a 17-page sitemap correct for
each build; Open Graph and Twitter tags with per-page 1200 × 630 cards and alt
text; valid JSON-LD (AccountingService, Person, WebSite, Service, FAQPage
matching the visible questions, BreadcrumbList, AboutPage, ContactPage) with
no unconfirmed address, area, rating, review, price or hours; alt text and
dimensions on every image; all internal links and anchors resolve; no thin
content pages and no location pages. No console errors or warnings on any
page.

**Privacy (21 checks):** no third-party requests while browsing all 18 pages
(fonts self-hosted); no cookies; no localStorage; nothing in session storage
from browsing; finder answers stored only after the visitor chooses to bring
them; no answers in the address bar; storage emptied after sending; the
analytics hook is never called. The privacy policy names FormSubmit and
Vercel, explains session storage and the finder, says there are no
advertising or analytics cookies, and makes no ICO registration claim.

**Print:** home, a service page and FAQs print as clean single-column
documents (re-checked in Phase 5 by rendering the PDF output).

**Progressive enhancement:** with JavaScript off, all content is visible,
tabs show every panel, FAQs open, the form posts directly to FormSubmit and
the finder page shows a contact fallback.

**Known limitations:**
- Fixed in Phase 5: at 200% text on a 390 px phone the header no longer
  fits on one row, so it wraps onto two (logo first, then the call button
  and Menu); nothing scrolls sideways.
- Not yet checked on real phones or in Safari (see "Browsers and devices").
- When printed, the homepage starts Jackie's photo on page 2 rather than
  splitting it across pages, which leaves space at the foot of page 1.
- At 320 px, the "How I help sole traders" button wraps to two balanced lines.

## After launch

- **Menu pinned at the top on phones (24 December 2026).** On an iPhone the
  header could scroll out of view and the bottom "Call Jackie / Send a
  message" bar could sit partway up the screen. The cause was the mobile
  menu's scroll lock: `overflow: hidden` on both `html` and `body` made
  `<body>` a scroll container, which unpinned the sticky header while the
  menu was open (the Close button went off screen) and could leave iOS
  Safari with fixed and sticky elements out of place after the menu closed.
  The lock now uses touch and wheel handlers that only let the menu itself
  scroll, never past its ends, so the header stays pinned at the top and the
  page does not move when the menu opens or closes. `scrollbar-gutter:
  stable`, which only existed for the old lock, was removed. The bottom bar
  stays; it is now a labelled `<aside>` ("Contact Jackie"), so its two
  shortcuts sit in a landmark screen reader users can find or skip, and its
  background is now solid navy (it was 97% opaque, so page text showed
  faintly through it).
- **Southsea Design Co. footer band (24 December 2026).** The small "Website
  by Southsea Design" text link was replaced by the studio's standard footer
  band from site-kit (`brand/southsea-design-co/footer/southsea-footer.html`,
  source `templates/credit.mjs`): drifting sea waves rising out of the
  footer, then a blue band with "Nicholson Bookkeeping Solutions © 2026" on
  the left and "Website by" plus the Southsea Design Co. logo (linking to
  southseadesign.co) on the right. Markup: `SouthseaFooter.tsx`; CSS:
  `src/styles/southsea-footer.css`, copied unchanged, with only the two
  per-site settings the kit asks for (the colour above the waves, and the
  band lined up with the footer's container). The copyright line moved into
  the band and "Privacy policy" moved into the footer's "More" links. Its
  colours, logo, wording and link stay as the kit has them. The waves stop
  for visitors who ask for reduced motion, and the band is left out of
  print.
