# Content handover: updating the business information

Everything the website says about Jackie and the business lives in **one
file**: `src/config/business.ts`. No page or component has these details
typed into it, so a change made there appears everywhere it should, and
nowhere else.

This guide covers what each setting does, where it appears, how to switch
on the parts that are built but hidden, and how to check a change before it
goes live.

---

## The three rules

1. **Only add genuine, confirmed information.** No estimates, examples or
   "for now" wording. Reviews need the client's written permission;
   credentials must be current and written exactly as the organisation
   writes them.
2. **Empty means hidden.** Anything left as `null` or `[]` simply doesn't
   appear: no empty boxes, headings or placeholders. You never need to delete
   a section to hide it.
3. **Some sections have a second switch.** Reviews, credentials, the review
   rating and the experience line also need their switch in `publish` (at
   the bottom of the file) set to `true`. This lets details be added and
   checked on a preview before they go live.

**No prices.** Jackie doesn't want prices, rates, packages, "from" prices or
estimates anywhere on the site. There is deliberately no setting for them.

---

## How to make a change

1. Open `src/config/business.ts` (on GitHub: open the file, then the pencil
   icon; or in a code editor).
2. Change the value. Keep the quote marks, commas and brackets exactly as the
   examples show. Text goes in single quotes: `'like this'`. For an
   apostrophe inside the text, use the curly one (’) or write `\'`.
3. Commit the change to a branch (not `main`) and push it. Vercel builds a
   preview within a minute or two and posts its link on the commit.
4. Check the preview at a phone width and a desktop width (see "Checking a
   change" below).
5. When it looks right, merge to `main`. Vercel publishes to the live domain
   automatically.

If the build fails, Vercel shows the error on the deployment. Almost always
it is a missing quote, comma or bracket on the line you changed.

---

## What each setting does and where it appears

### Contact

| Setting | Example | Appears in |
| --- | --- | --- |
| `phone.display` | `'07729 028009'` | Header, mobile menu, mobile call bar, contact section, footer, every "Call" link |
| `phone.href` and `phone.e164` | `'tel:+447729028009'`, `'+447729028009'` | Tap-to-call links and search engine data. Change all three together |
| `email` | `'nicholsonbookkeepingsolutions@gmail.com'` | Contact section, footer, privacy policy, search engine data **and the address the contact form sends to** |
| `openingHours` | `[{ days: 'Monday to Friday', hours: '9am to 5pm' }]` | Contact section and footer |
| `responseExpectation` | `'I usually reply within one working day.'` | Contact section and the message shown after an enquiry is sent |

**Changing the email address.** The contact form sends through FormSubmit to
whatever address is in `email`. Only change it once the new mailbox exists.
After the change, the first enquiry to the new address triggers a one-time
confirmation email from FormSubmit, which must be clicked before enquiries
are delivered. Send one test enquiry yourself straight after going live with
a new address, and confirm it arrives.

### Where and how Jackie works

| Setting | Example | Appears in |
| --- | --- | --- |
| `workingArrangements` | `'I work remotely by phone, email and video call, and can meet in person locally.'` | Contact section |
| `serviceArea` | `['Portsmouth', 'Hampshire']` | Search engine data only (`areaServed`). Not shown as text |
| `address` | `{ addressLocality: 'Portsmouth', addressRegion: 'Hampshire' }` | Search engine data only. Leave `null` unless Jackie wants an address published |

Do not create separate pages for each town or area. Thin "bookkeeper in
[town]" pages tend to hurt rankings rather than help.

### Online profiles

| Setting | Example | Appears in |
| --- | --- | --- |
| `facebookUrl` | `'https://www.facebook.com/…'` | Footer and search engine data (`sameAs`) |
| `googleBusinessProfileUrl` | The Maps listing link | Footer and search engine data |
| `otherProfiles` | `[{ label: 'LinkedIn', url: 'https://…' }]` | Footer and search engine data |

Use the link to the profile itself, not a search results page.

### About Jackie

| Setting | Example | Appears in | Switch |
| --- | --- | --- | --- |
| `experience` | `'Bookkeeping since 2012'` | Under the homepage hero, and the About page portrait caption | `publish.experience` |
| `biography.whyStarted` | `['First paragraph.', 'Second paragraph.']` | "Why I started the business" on the About page | none |
| `biography.background` | as above | "My background" on the About page | none |
| `values` | `[{ title: 'No question too small', text: 'One sentence.' }]` | "What matters to me" on the About page (three to six work best) | none |
| `photos` | see "Photographs" below | Gallery on the About page | none |

### Credentials

All five lists use the same shape:

```ts
{
  name: 'Association of Accounting Technicians', // exactly as the organisation writes it
  detail: 'Licensed member',                      // optional
  url: 'https://…',                               // optional: a public register or verification page
  logo: '/images/credentials/aat.svg',            // optional: only a logo you're licensed to use
}
```

| Setting | Appears in |
| --- | --- |
| `qualifications` | Under the homepage hero and the About page, under "Qualifications" |
| `memberships` | As above, under "Memberships" (include anti-money-laundering supervision here) |
| `software` | As above, under "Software" (partner or certification status only if held) |
| `insurance` | About page |
| `registrations` | About page (e.g. HMRC agent status, if Jackie wants it shown) |

Then set `publish.credentials = true`.

`icoRegistrationNumber` (e.g. `'ZA123456'`) appears in the privacy policy as
a line naming the registration. It needs no switch.

### Reviews

```ts
testimonials: [
  {
    quote: 'Exactly what the client wrote.',   // never reworded
    name: 'Jane Smith',
    business: 'Smith Plumbing',                // or occupation: 'Self-employed plumber'
    source: 'Google review',                   // optional
    sourceUrl: 'https://g.co/…',               // optional
    services: ['bookkeeping'],                 // optional: also shows it on those service pages
  },
],
```

| Setting | Appears in | Switch |
| --- | --- | --- |
| `testimonials` | Homepage reviews section, a "Reviews" link in the main menu, and the matching service pages | `publish.testimonials` |
| `reviewSummary` | A rating line under the homepage hero: `{ source: 'Google', rating: 4.9, count: 27, url: '…' }`, copied exactly from the public profile | `publish.reviewSummary` |
| `featuredStory` | One highlighted client story under the reviews (situation, what Jackie did, outcome, optional quote), with the client's permission | `publish.testimonials` |

Service slugs for `services`: `bookkeeping`, `self-assessment`,
`vat-returns`, `payroll`, `cis-support`, `catch-up-bookkeeping`.

### Photographs

1. Export each photo as WebP (and optionally AVIF) at about 1200 px wide,
   quality about 75. squoosh.app does this in the browser.
2. Put the files in `public/images/about/`.
3. Add an entry to `photos`:

```ts
photos: [
  {
    src: '/images/about/desk-1200.webp',
    avif: '/images/about/desk-1200.avif', // optional
    width: 1200,
    height: 800,                          // the file's real pixel size
    alt: 'Jackie working through receipts at her desk',
    caption: 'Optional caption',
  },
],
```

Genuine photographs only: no stock or AI-generated images. See
`PHOTOGRAPHY_BRIEF.md` for the shot list.

Replacing the main portrait (the homepage hero and About page) is a design
change rather than a content change, because the crop has to be checked at
every width. `REDESIGN_NOTES.md` → "Updating photos" lists the file names
and sizes.

---

## Other content files

The words on each page are in `src/content/`. Edit these the same way:

| File | Holds |
| --- | --- |
| `services.ts` | Each service's page: headline, intro, what's included, who it's for, FAQs used, search title and description |
| `audiences.ts` | The "Who I help" tabs and the three audience pages |
| `faqs.ts` | Published FAQs, and `pendingFaqs` (prepared questions waiting for Jackie's answers, not shown) |
| `about.ts` | The fixed parts of the About page (reads Jackie's biography, values and photos from `business.ts`) |
| `trust.ts` | Reads credentials and reviews from `business.ts`; nothing to edit here |
| `src/routes.ts` | Search titles and descriptions for the homepage and the fixed pages |

Keep search titles under about 60 characters (the build adds
"| Nicholson Bookkeeping" to the end) and descriptions under 160.

---

## Sharing images (how links look on Facebook, WhatsApp, LinkedIn)

Each page has its own 1200×630 card in `public/images/og/`, generated from
`scripts/og/cards.mjs`. The cards hold no contact details, so changing
`business.ts` never makes them out of date.

To change a card's wording, or after changing a page heading:

```bash
npm install --no-save playwright sharp
npx playwright install chromium
node scripts/og/generate.mjs            # all cards
node scripts/og/generate.mjs payroll    # only cards whose name contains "payroll"
```

Commit the new JPEGs. Facebook and LinkedIn cache previews for a while; their
sharing debuggers (Facebook Sharing Debugger, LinkedIn Post Inspector)
refresh them.

---

## Checking a change

On the Vercel preview link:

- **Phone width.** Open it on a phone, or in a desktop browser's device
  mode at 390 px. Check the section you changed, the header and the footer.
- **Desktop width.** Check the same at full width.
- **Contact details.** Tap the phone number and email links; they should open
  the dialler and email app with the right details.
- **Reviews and credentials.** Confirm every name, rating and figure against
  its source.
- **Form.** Only after an email address change: send one real test enquiry.
  Otherwise there is no need to send test enquiries; the form has an
  automated test suite.

Previews are kept out of search engines automatically. Only the live
production site is indexable, so previews can be shared freely.

---

## Quick reference: switching on hidden sections

| To show | Fill in | Then set |
| --- | --- | --- |
| Reviews (homepage, service pages, menu link) | `testimonials` | `publish.testimonials = true` |
| Client story | `featuredStory` | `publish.testimonials = true` |
| Review rating line | `reviewSummary` | `publish.reviewSummary = true` |
| Qualifications, memberships, software, insurance, registrations | the lists under "Credentials" | `publish.credentials = true` |
| Experience line | `experience` | `publish.experience = true` |
| Opening hours, reply times, working arrangements | the matching setting | nothing |
| About page biography, values, photos | the matching setting | nothing |
| Facebook, Google and other profiles | the matching setting | nothing |
| ICO registration line | `icoRegistrationNumber` | nothing |
| Southsea Design Co. band at the foot of every page | nothing: switched on at launch | `features.designCredit` in `src/config/site.ts` |

---

## Jackie's checklist: where each item goes

`JACKIE_CONTENT_CHECKLIST.md` is the plain-English version sent to Jackie.
This is where each answer is entered.

| Checklist item | Where it goes |
| --- | --- |
| Reviews, Google rating | `testimonials`, `reviewSummary` (then the `publish` switches) |
| Qualifications, memberships, software, registrations, insurance | the "Credentials" lists (then `publish.credentials`) |
| How long she's been doing this | `experience` (then `publish.experience`) |
| Working hours, reply time | `openingHours`, `responseExpectation` |
| Why she started, background | the About page biography settings |
| How she works, areas covered | `workingArrangements`, `serviceArea` (and `address` only if she wants one published) |
| Social profiles | `facebookUrl`, `googleBusinessProfileUrl`, `otherProfiles` |
| Photos | `photos` (see `PHOTOGRAPHY_BRIEF.md`) |
| Business email | `email` (then one real test enquiry: FormSubmit asks the new inbox to confirm once) |
| ICO number | `icoRegistrationNumber` |
| Answers to the common questions | the unpublished drafts in `src/content/faqs.ts` |
| How clients send records | step 3 of "How it works" in `src/content/trust.ts` |
| Homepage quote | `src/components/sections/MeetJackie.tsx` |
| Limited companies | Support Finder wording in `src/components/finder/SupportFinder.tsx` |
| Southsea Design Co. band | `features.designCredit` in `src/config/site.ts` (on since launch) |

### Can the site take all of this without a redesign?

Yes. Every setting above was filled with clearly labelled test content at
realistic lengths, in a temporary copy of the site that was never committed
or deployed. It was built and checked at desktop (1440 px) and phone
(390 px) widths in Phase 4 (24 December 2026). Everything appeared in its
designed place and nothing scrolled sideways. Reviews appeared only on the
pages they relate to, and the search engine data listed only the reviews
visible on each page.

The check was repeated after the Phase 5 changes, against the same test
content, across the full text-size matrix: every page at 320, 375, 390, 430
and 768 px, at 100%, 150% and 200% text. All 270 combinations passed: no sideways
scrolling, header and menu usable, and no text cut off.

The line under the homepage introduction lists every qualification,
membership and software entry, so it reads best with the three or four most
important ones.
