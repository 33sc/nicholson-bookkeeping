# Phase 5 technical report: final polish and pre-launch quality control

Branch `redesign/premium-2026`, 24 December 2026. The live website (`main`)
has not been touched, and no enquiry has been sent to Jackie at any stage.
Development has stopped here, ready for the client presentation.

Every result below is from a check that was actually run on the final Phase
5 build. Where a check used emulation rather than a real device or browser,
the report says so.

## What changed in Phase 5

No redesign. Typography, colours, photography, page structure and the
desktop layout are unchanged: an automated pixel comparison of the desktop
homepage hero at 1440, 1280 and 1024 px matches Phase 4 exactly. The details
are in `REDESIGN_NOTES.md` under "Phase 5".

| Area | Before | After |
| --- | --- | --- |
| Large text on phones (150% and 200%) | 0 of 270 page × width × text-size combinations without sideways scrolling | 270 of 270 |
| Jackie's photo on the first phone screen (390 × 844) | 47 px | 267 px (version B of four compared) |
| Mobile homepage length (390 px) | 12,124 px, 14.4 screens | 11,504 px, 13.6 screens |
| "Speak to Jackie" in the menu on short phones | below the fold | pinned at the bottom of the menu |
| Closing the menu | jumped to the top of the page | returns focus to Menu, page stays put |
| Email address at 200% text, 390 px | ran off the screen | wraps at the @, then between words |
| Headings, intros and FAQ questions ending on a single word | 17 | 0 |
| Homepage mobile Lighthouse performance | 88 (photo downloaded twice) | 98–99 |

## Decisions kept, and why

- **Section spacing on phones (64 px).** Already compact. Removing
  repetition saved more space than tightening spacing would, without making
  the page feel crowded.
- **"You're certainly not alone" card, the featured service cards, the
  homepage quote.** Each does a job nothing else on the page does.
  Reassurance, the route into the services, and Jackie's own voice.
- **Hero version B, not C or D.** C gained only 16 px more photo and turned
  "Explore services" into a text link. D put the reassurances first and
  pushed the photo 83 px lower. B keeps the full headline and both buttons.
- **"Not sure what you need?" support finder card.** It appears about five
  screens before the contact form's new line with similar wording, so it does
  not read as repetition.
- **Contact: requested versus suggested services.** Unchanged in behaviour.
  Only the wording of the form introduction, the services hint and the
  removal message changed.

## Verification

Chromium (Playwright) unless stated. Form submissions went to an
intercepted FormSubmit endpoint, or one that could not be reached.

| Check | Result |
| --- | --- |
| Type check, lint, production and preview builds | clean, 0 warnings |
| Overflow matrix: 18 pages (incl. 404) × 320/375/390/430/768 px × 100/150/200% text | 270 / 270 |
| Same matrix with every hidden content slot filled with test content | 270 / 270 |
| Mobile menu behaviour (390 × 844, 375 × 667, 320 × 568, landscape 844 × 390, 150% and 200% text) | 70 / 70 |
| Mobile layout, touch targets, call bar (hides at form and footer) | 35 / 35 |
| Email address wrapping (5 widths × 3 text sizes, all contexts) | 114 / 114 |
| Single-word last lines (1440, 1024, 390, 375 px) | 0 |
| Support finder regression | 61 / 61 |
| Requested versus suggested services | 46 / 46 |
| Finder lifecycle | 31 / 31 |
| User journeys | 55 / 55 |
| Form validation, mocked success, failure and `success: false`, retry | 37 / 37 |
| Privacy (no third-party requests, no cookies, nothing sent before submit) | 21 / 21 |
| Accessibility: axe-core, 18 pages at 1280 and 375 px | 0 violations |
| Accessibility: axe-core, 5 interactive states at both widths | 0 violations |
| Accessibility: keyboard, focus, text spacing, reflow, reduced motion, tabs, FAQs | 25 / 25 |
| Links: 17 pages and the 404, 53 internal links | 0 broken |
| JavaScript errors or console warnings | 0 |
| Metadata, canonicals, noindex on preview, robots.txt, sitemap, structured data, images | 28 / 28 (preview), 28 / 28 (production build) |
| No JavaScript: content visible, form posts directly, finder fallback | pass |
| Print (home, a service page, FAQs) | clean single-column output |
| Pricing and placeholder scan of all HTML and JavaScript | 0 real matches (1 false positive: "Your sales, purchases and costs"; 7 in minified React code) |
| `npm audit` (production dependencies) | 0 vulnerabilities |
| Desktop hero, pixel comparison with Phase 4 (1440, 1280, 1024 px) | identical |
| Desktop full pages (18 pages at 1440 and 1024 px), checked by eye | only intended copy and line-wrapping changes |
| Firefox 162 (Gecko) via WebDriver | 14 / 14 |
| WebKitGTK 2.52 (WebKit) via WebDriver | 10 / 10 |

**Lighthouse 12**, production-mode build served with compression
(Performance / Accessibility / Best practices / SEO):

| Page | Mobile | Desktop |
| --- | --- | --- |
| Home | 99 / 100 / 100 / 100, LCP 1.9 s | 99 / 100 / 100 / 100, LCP 0.8 s |
| Services | 99 / 100 / 100 / 100, LCP 1.8 s | 100 / 100 / 100 / 100, LCP 0.6 s |
| Everyday Bookkeeping | 99 / 100 / 100 / 100, LCP 2.0 s | 100 / 100 / 100 / 100, LCP 0.6 s |
| CIS Support | 99 / 100 / 100 / 100, LCP 1.9 s | 100 / 100 / 100 / 100, LCP 0.6 s |
| About | 100 / 100 / 100 / 100, LCP 1.9 s | 99 / 100 / 100 / 100, LCP 0.8 s |
| Who I help | 100 / 100 / 100 / 100, LCP 1.8 s | 100 / 100 / 100 / 100, LCP 0.5 s |
| Support Finder | 96 / 100 / 100 / 100, LCP 2.4 s | 100 / 100 / 100 / 100, LCP 0.6 s |
| Contact | 100 / 100 / 100 / 100, LCP 1.7 s | 100 / 100 / 100 / 100, LCP 0.4 s |

CLS ≤ 0.003 and TBT ≤ 46 ms everywhere. Scores vary by a few points between
runs. The first full run found the homepage at 88 on mobile. Moving Jackie's
photo onto the first phone screen made it the largest element. An old
mismatch between the photo's preload and the image itself then meant phones
downloaded it twice. That mismatch is fixed, and three re-runs scored 99, 99
and 98.

## How this was tested, and what was not

- **Emulated:** phone screens (Chromium device emulation), large text
  (Chromium's default font size setting, which is what the browser text-size
  preference changes; Firefox's default font size), and iPhone safe areas.
- **Other engines:** Firefox and WebKitGTK are the real Gecko and WebKit
  engines, but in desktop Linux browsers driven by WebDriver. Phone widths
  in those two were tested inside a frame, because desktop Firefox will not
  open a window narrower than 500 px. WebKit was tested at 100% text only.
- **Not tested:** real iPhones or Android phones, Safari on iOS or macOS,
  and a phone's own larger-text setting. These are listed as a launch step
  in `PRE_LAUNCH_CHECKLIST.md`.
- **Not done, by design:** no real enquiry was sent, and nothing was
  deployed to production.

## Outstanding launch requirements

1. Jackie reviews the preview and approves it (`PRE_LAUNCH_CHECKLIST.md`,
   section 1).
2. Jackie's content, as much or as little as she likes
   (`JACKIE_CONTENT_CHECKLIST.md`). The site is complete without it. Every
   section that depends on it stays hidden until it is added.
3. A quick look on a real iPhone and Android phone, including the phone's
   larger text setting (section 3).
4. Jackie's go-ahead to publish, then merge into `main` (section 4).
5. One real test enquiry, at a time agreed with Jackie, straight after
   launch (section 5). If the email address has changed by then, FormSubmit
   first sends a confirmation email that must be clicked.
