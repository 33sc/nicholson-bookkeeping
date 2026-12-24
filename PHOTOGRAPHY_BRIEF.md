# Photography brief: Nicholson Bookkeeping Solutions

## Why
Jackie is the reason people choose a sole-practitioner bookkeeper over a
firm or an app. The site is designed around her, and the current portrait
works well, but it is the only photograph available. It now appears in the
homepage hero, on the About page (cropped differently) and as a small circle
beside the homepage quote. A small set of consistent, natural photographs
would give each page its own image and make the whole site feel more
personal.

## Ground rules
- **Only genuine photographs.** Every image must be of Jackie, her real
  workspace or her own materials. No AI-generated or digitally altered
  pictures of Jackie, and no artificially extended backgrounds around her.
- **No staged client meetings.** A client may only appear if they are a real
  client who has signed a model release. Otherwise use the "with a client"
  alternatives below, which show Jackie's side of the conversation only.
- **No generic stock photography.** No handshakes, pointing at charts,
  calculators on white desks or models in suits.

## The feeling
Warm, calm, capable, approachable. "You can tell her anything about your
books and she won't judge." Natural daylight, relaxed posture, genuine
expression. Not corporate, not glossy, not "accountant pointing at a laptop".

## Shot list (priority order)

### 1. Alternative hero portraits (highest priority)
- **Placement:** homepage hero, right-hand column on desktop; full width
  under the introduction on phones; offset right on tablets.
- **Aspect ratio:** portrait 4:5, at least 2400 px tall.
- **Composition:** head to waist, looking at the camera with a relaxed smile.
  Leave generous space **above the head** (at least a fifth of the frame)
  and some space either side. The current portrait is cropped so tightly
  that the site cannot give it breathing room. The bottom-left corner is
  covered by a teal curve and Jackie's name, so keep hands and anything
  important away from it.
- **Variations:** three or four, so the site can be art-directed: straight
  to camera, a slight turn of the body, a softer half-smile, and one framed
  slightly wider.
- **Lighting:** soft window light from one side, a gentle fill on the other.
  No hard flash.
- **Clothing:** plain mid-tone or soft colours (soft blue, teal, cream, white,
  grey). Avoid black (it disappears into the navy background), busy
  patterns and logos.
- **Background:** light and uncluttered, softly out of focus. A plant or a
  bookshelf is fine. It should read as lighter than the navy page behind it.

### 2. Desk portrait
- **Placement:** About page hero (replaces the current About crop) and the
  homepage "Meet Jackie" area if wanted.
- **Aspect ratio:** landscape 4:3, at least 2400 px wide.
- **Composition:** Jackie seated at her desk, turned towards the camera,
  with the desk and part of the room visible. Face in the upper third.
- **Lighting:** natural daylight, slightly warm.
- **Clothing:** as above; a second outfit gives variety.
- **Background:** her real workspace, tidied but lived-in.

### 3. Working at the laptop
- **Placement:** About page gallery, service pages (Everyday Bookkeeping,
  Catch-up Bookkeeping).
- **Aspect ratio:** landscape 3:2.
- **Composition:** Jackie looking at the screen or paperwork, not at the
  camera. Shoot from the side or over the shoulder, with the screen angled
  away or showing nothing legible.
- **Lighting:** daylight from the window side, screen brightness turned down.
- **Background:** desk, shelves, a mug, a notebook: the real setting.

### 4. With a client (privacy-safe)
- **Placement:** "How it works" and the contact page.
- **Aspect ratio:** landscape 3:2.
- **Composition (choose one):**
  - Jackie on the phone at her desk, mid-conversation, smiling.
  - Jackie on a video call, filmed from behind her screen so only she is
    visible.
  - A real client, seen from behind or out of focus, **only** with a signed
    model release and nothing that identifies them.
- **Lighting:** natural, relaxed.
- **Note:** never stage a meeting with someone posing as a client.

### 5. Details
- **Placement:** small supporting images on service pages, the About gallery,
  social sharing.
- **Aspect ratio:** square 1:1 and landscape 3:2.
- **Ideas:** labelled folders, a receipt box being sorted, a notebook with a
  pen, a coffee cup beside a closed laptop, hands sorting paperwork (no
  legible figures).
- **Lighting:** soft, slightly overhead daylight.

### 6. Landscape office / workspace
- **Placement:** wide banner on the About page, social sharing image.
- **Aspect ratio:** landscape 16:9, at least 2800 px wide.
- **Composition:** the whole workspace with Jackie small in the frame
  (working, or looking up), leaving calm space on one side for text.
- **Background:** the real room. Clear away anything personal she doesn't
  want shown.

### 7. Candid
- **Placement:** About page gallery, future social posts.
- **Aspect ratio:** any; at least one portrait and one landscape.
- **Composition:** genuinely unposed moments: laughing on a call, making a
  coffee, reaching for a folder. The photographer should keep shooting
  between set-ups.

## Styling summary
- **Wardrobe:** two or three plain outfits in soft or mid tones; avoid pure
  black, strong patterns and logos.
- **Grade:** natural, slightly warm, lightly retouched at most. Keep skin
  tones true and do not reshape or smooth faces.
- **Colour note:** the site's colours are deep navy (#10243D) and teal
  (#2AA79B). Photos sit on navy, ivory (#FAF9F6) and white backgrounds, so
  avoid strong orange or red casts.

## Privacy
- No client paperwork with legible names, figures, bank details or HMRC
  references in any shot.
- No screens showing real client data.
- Anyone else who appears must sign a model release.

## Delivery
- Full-resolution JPEGs (sRGB), plus 3 to 5 selects per shot.
- File names that describe the shot, e.g. `jackie-hero-portrait-01.jpg`.
- The developer will create the web versions (AVIF/WebP at several sizes)
  and art-direct the crops for phones, tablets and desktops. Crops will
  only ever trim the photograph, never extend or alter it.

## Where to put them
Send the selects to whoever maintains the site. They replace the files in
`public/images/` (see "Updating photos" in `REDESIGN_NOTES.md`). About page
gallery photos are added to `photos` in `src/config/business.ts` (see
`CONTENT_HANDOVER.md` → "Photographs").

The sharing cards (the preview image when a page link is posted on
Facebook, WhatsApp or LinkedIn) use the hero portrait. After a new hero
portrait is chosen, regenerate the cards (`node scripts/og/generate.mjs`) so
every link preview matches the site.
