# Content checklist for Jackie

The new website works without any of this. Each item fills a space that is
already designed and built but stays hidden until real details exist. Nothing
needs redesigning when they arrive.

**Please only send what is true and current.** If something doesn't apply,
just say so. There is no pricing anywhere on the site, and there won't be.

How each item is entered: `CONTENT_HANDOVER.md`. Fuller background:
`CLIENT_INFORMATION_NEEDED.md`.

---

## Most useful before launch

These help a visitor decide to get in touch.

- [ ] **1. Client reviews (two or three)**
  The client's exact words, with their written permission. Include how they'd
  like to be named (e.g. "Jane Smith, Smith Plumbing" or "Self-employed
  plumber"), where the review came from (e.g. Google) and, if you like, which
  service it relates to. If you have a public Google rating, send the rating,
  the number of reviews and the link.
  *Appears:* a Reviews section on the homepage, on the matching service pages,
  and as a "Reviews" menu item. *Setting:* `testimonials`, `reviewSummary`.

- [ ] **2. Qualifications**
  Written exactly as the awarding body writes them, with the level
  (e.g. "Level 3 Certificate in Bookkeeping").
  *Appears:* under the homepage introduction and on the About page.
  *Setting:* `qualifications`.

- [ ] **3. Professional registrations**
  Whichever you hold and want shown: your anti-money-laundering supervisor,
  HMRC agent status, professional indemnity insurance, and your ICO
  registration number if you have one.
  *Appears:* About page; the ICO number appears in the privacy policy.
  *Setting:* `registrations`, `insurance`, `icoRegistrationNumber`.

- [ ] **4. Memberships**
  The organisation's name exactly as it writes it, your membership level,
  and a link to its public register if there is one. Logos only if the
  organisation allows members to use them.
  *Appears:* with your qualifications. *Setting:* `memberships`.

- [ ] **5. Years of experience**
  A short phrase you're happy to stand behind, e.g. "Bookkeeping since 2012".
  *Appears:* under the homepage introduction and under your photo on the
  About page. *Setting:* `experience`.

- [ ] **6. Business hours and reply time**
  The days and hours you're available, and how quickly you usually reply
  (only a promise you can keep).
  *Appears:* contact section, footer, and the message shown after someone
  sends an enquiry. *Setting:* `openingHours`, `responseExpectation`.

## Useful soon after launch

- [ ] **7. Geographical coverage**
  The towns or areas you're happy to name. They help search engines show the
  business to nearby people. A street address is only needed if you want one
  published.
  *Appears:* search engine information, and in your own words in item 8.
  *Setting:* `serviceArea`, `address`.

- [ ] **8. Remote working arrangements**
  One sentence on how you work, e.g. "I work remotely by phone, email and
  video call, and can meet in person locally."
  *Appears:* contact section. *Setting:* `workingArrangements`.

- [ ] **9. Accounting software**
  The software you use with clients. Mention partner or certification status
  only if you hold it.
  *Appears:* with your qualifications. *Setting:* `software`.

- [ ] **10. Social media links and Google Business Profile**
  Links to profiles you actively use (not search results).
  *Appears:* footer, and search engine information.
  *Setting:* `facebookUrl`, `googleBusinessProfileUrl`, `otherProfiles`.

## Whenever you're ready

- [ ] **11. Additional photography**
  Two or three new photos make the biggest difference: an alternative
  portrait, you at your desk, and a workspace detail. See `PHOTOGRAPHY_BRIEF.md`.
  *Appears:* a photo gallery on the About page. *Setting:* `photos`.

- [ ] **12. Branded email address**
  Only once the new mailbox exists and you can receive email at it. Your
  current Gmail address keeps working until then.
  *Appears:* everywhere your email is shown, and it becomes the address the
  contact form sends to. *Setting:* `email`.
  After the change, the first enquiry triggers a one-time confirmation email
  from FormSubmit, the form service. It must be clicked before enquiries are
  delivered, so send one test enquiry yourself straight after the change.

---

## Can the site take all of this without a redesign?

Yes. On 24 December 2026 every one of the settings above was filled with
clearly labelled test content, at realistic lengths. That was done in a
temporary copy of the site, never committed or deployed. The copy was built
and checked at desktop (1440 px) and phone (390 px) widths:

- everything appeared in its designed place, with no layout changes needed
- no page scrolled sideways at either width
- reviews appeared only on the pages they relate to, and the information for
  search engines listed only the reviews visible on each page

One thing to keep in mind: the line under the homepage introduction lists
every qualification, membership and software entry, so it reads best with
your three or four most important ones.

Reviews, the review rating, the credentials (qualifications, memberships,
software, insurance and registrations) and the experience line each have a
second "publish" switch, so they can be checked on a preview before they go
live. `CONTENT_HANDOVER.md` explains how to use them.
