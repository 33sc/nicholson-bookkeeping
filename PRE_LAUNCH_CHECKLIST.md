# Pre-launch checklist

The redesign is on the `redesign/premium-2026` branch and its Vercel
preview. The live website is built from `main` and is unchanged. Going live
means merging this branch into `main`; Vercel then builds the production
site on the existing domain.

Work through the sections in order. Items marked **(Jackie)** need her
answer or approval; everything else can be done by whoever manages the site.

---

## 1. Approvals (Jackie)

- [ ] Has read every page on the preview, at phone and desktop size.
- [ ] Confirms the six service descriptions match what she offers
      (`CLIENT_INFORMATION_NEEDED.md`, section 3, item 5).
- [ ] Confirms or replaces the homepage quote shown next to her name.
- [ ] Confirms how clients usually share records ("How it works", step 3).
- [ ] Confirms what she does for limited companies (year-end accounts,
      Corporation Tax, alongside the client's accountant, or neither).
- [ ] Says whether she supports Making Tax Digital for Income Tax.
- [ ] Approves the privacy policy, says whether she is registered with the
      ICO (and the number, if it should be shown), and how long enquiry
      emails are kept.
- [x] "Website by Southsea Design" footer credit: switched on for launch
      (`features.designCredit` in `src/config/site.ts`; set to `false` to
      remove it).
- [ ] Confirms she is happy for the site to go live without prices
      (already decided: none are shown anywhere).
- [ ] Gives the go-ahead to publish (merge into `main`).
- [ ] Agrees a time for **one** real test enquiry straight after launch
      (section 5). No test enquiry has been sent to her at any stage.

## 2. Content (optional before launch, can follow afterwards)

Each of these switches on a section that is already built and hidden. The
site is complete without them. How to add each one:
`CONTENT_HANDOVER.md`.

- [ ] Client reviews, with permission, then `publish.testimonials`.
- [ ] Review rating from a public profile, then `publish.reviewSummary`.
- [ ] Qualifications, memberships, software, insurance, registrations,
      then `publish.credentials`.
- [ ] Experience line, then `publish.experience`.
- [ ] Opening hours, reply time, working arrangements.
- [ ] Facebook page link (the current site links to a Facebook search page,
      so it is hidden) and Google Business Profile link.
- [ ] About page biography, values and photographs.
- [ ] Answers to the eight prepared FAQs (`pendingFaqs` in
      `src/content/faqs.ts`).
- [ ] New photography (`PHOTOGRAPHY_BRIEF.md`).

After any content change: check the preview at 390 px and desktop width
before merging.

## 3. Final checks on the preview

- [ ] The preview opens without signing in (Vercel deployment protection is
      off for previews).
- [ ] Phone number and email are correct everywhere: 07729 028009 and
      nicholsonbookkeepingsolutions@gmail.com.
- [ ] No prices, placeholder text or unconfirmed claims on any page.
- [ ] Every section that depends on missing information is hidden, not
      empty.
- [ ] Automated checks pass on the final commit (see "Re-running the
      checks" below).
- [ ] **On real phones** (not yet done: every phone test so far used browser
      emulation or desktop browser engines): open the preview on an iPhone in
      Safari and on an Android phone in Chrome. Check the homepage, the menu
      (open, scroll, close), the support finder and the contact form, then
      turn on the phone's larger text setting (iPhone: Settings → Accessibility
      → Display & Text Size → Larger Text; Android: Settings → Display → Font
      size) and check that nothing runs off the side of the screen. Do not
      submit the form.

## 4. Going live

- [ ] Merge `redesign/premium-2026` into `main` (pull request, then merge).
- [ ] Vercel builds production. The build log should end with
      `Prerendered 17 pages + 404 (INDEXABLE production build).` If it says
      `noindex`, stop: the production build is not being recognised
      (`VERCEL_ENV` must be `production`; `SITE_INDEXABLE=false` must not be
      set).
- [ ] The production deployment shows **Ready** and the live domain serves
      the new design.

## 5. Straight after launch (within the hour)

On the live domain, www.nicholsonbookkeepingsolutions.co.uk:

- [ ] Homepage, a service page, the support finder and the contact page
      load, at phone and desktop size.
- [ ] `/robots.txt` says `Allow: /` and lists the sitemap.
- [ ] `/sitemap.xml` lists 17 pages, all on the www domain.
- [ ] View the homepage source: there is **no** `noindex` robots tag, and
      the canonical link is the www homepage.
- [ ] Old addresses redirect: `/privacy`, `/about-jackie`, `/who-we-help`,
      `/how-it-works`, `/services/bank-reconciliations`,
      `/services/tax-returns`, `/index.html`.
- [ ] A missing page (e.g. `/test-404`) shows the branded "Sorry, this
      page…" page.
- [ ] Tap the phone and email links on a phone.
- [ ] **Send one real test enquiry, with Jackie's agreement**, and confirm it
      arrives in her inbox with the subject "New website enquiry: …". The
      form uses the same FormSubmit address as the current site, so no
      re-activation is expected; if the email address was changed, FormSubmit
      first sends a confirmation email that must be clicked.
- [ ] Share the homepage link in a private message to yourself (WhatsApp or
      similar) to confirm the sharing card shows.

## 6. Search engines (first week)

- [ ] Google Search Console: add or verify the domain property, submit
      `https://www.nicholsonbookkeepingsolutions.co.uk/sitemap.xml`, and
      request indexing of the homepage.
- [ ] Bing Webmaster Tools: import from Search Console, or submit the
      sitemap.
- [ ] Google Business Profile, if Jackie has one: check the website link
      points to the www homepage. Add its link to `business.ts` so the site
      links back.
- [ ] Check Search Console's Pages report after a week for crawl errors or
      unexpected "Excluded by noindex" pages.

## 7. If something goes wrong

- **Roll back:** in Vercel → Deployments, open the previous production
  deployment (the current live site) and choose **Instant Rollback**. The old
  site is back within seconds; the branch is unaffected.
- **Form not delivering:** check Jackie's spam folder for FormSubmit mail,
  then check the FormSubmit activation for the address. Visitors always see
  the phone number and email as alternatives if sending fails.
- **Pages showing `noindex` in production:** see section 4.

## 8. Things deliberately not done (decide later if wanted)

- **Analytics:** none installed. The site has privacy-safe event hooks
  ready (`src/lib/analytics.ts`, switched off). Adding a provider means
  updating the privacy policy, adding consent if it sets cookies, and setting
  `analytics.enabled` in `src/config/site.ts`.
- **Location pages:** none, because no service area has been confirmed, and
  thin town pages usually do more harm than good. A confirmed area can be
  added to `serviceArea` for search engine data.
- **Prices:** none, at Jackie's request.

---

## Re-running the checks

The QA scripts used for each phase are not part of the site, but the
basics can be re-run from the repository:

```bash
npm run build      # type-check, build and prerender; must finish without errors
npm run lint
SITE_INDEXABLE=true npm run build   # production-mode build, to check SEO locally
npm run preview    # serve dist/ locally
```

Then check the pages in `REDESIGN_NOTES.md` → "QA results" against the local
preview, or run Lighthouse in Chrome DevTools on the production-mode build.
