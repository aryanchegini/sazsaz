# Saz Saz — Project Brief for Claude Code

This document is the handoff from a design/planning session into the build phase. Read it fully before touching code. Wireframes are in `wireframes/` (PNGs) and the design tokens are in `reference/styles.css`.

---

## What this is

A website for **Saz Saz** (ساز ساز), a small Persian music school in north London run by Alireza Keshavarz ("Ostad"). The site replaces an outdated WordPress/Elementor build at sazsaz.com. Three things it needs to do:

1. Showcase Ostad as a teacher (about page, philosophy, workshop photos)
2. Let visitors browse Persian instruments for sale (catalogue + product pages)
3. Provide clear routes to contact him — for lessons, repairs, or instruments

There is **no checkout flow**. All instrument purchases happen via direct conversation. PayPal is provided on the contact page for paying for an *already-agreed* lesson or instrument, with a clear note that buyers must speak to Ostad first.

Audience is split: Persian/Iranian diaspora in London (primary, mostly Farsi-speaking) and curious Anglophone learners (secondary). The site is in English with Persian/Farsi touches throughout (wordmark, instrument names, one Hafez line on the homepage).

---

## Stack

- **Astro** (App Router-style file-based routing, .astro components, content collections for instruments and repairs)
- **TypeScript** throughout
- **Sanity** as the headless CMS for instruments and (optionally) repair gallery items
- **Tailwind CSS** for utilities, but the design tokens (colours, type) live as CSS custom properties — see `reference/styles.css`
- **Vercel** for hosting (Astro static output, but Vercel handles redirects, contact form serverless function, etc.)
- Custom domain: `sazsaz.com` (currently in use, owner has WordPress login — DNS swap happens at the end)

Why Astro: site is content-heavy, mostly static, doesn't need a JS framework runtime on most pages. Faster loads, better SEO, smaller bundle, simpler hosting.

---

## Site map

Seven pages, all linked from a centred header navigation:

```
/                  Home
/about             About Ostad
/instruments       Catalogue (filterable grid)
/instruments/[slug]  Single product page
/lessons           Lesson info, fees, philosophy
/repairs           Repair services + before/after gallery
/contact           Contact form, direct details, PayPal
```

A `/instruments/past/` route for the archive of sold instruments is a nice-to-have (linked from the catalogue), but can ship in v2.

---

## Design system

### Colour palette (green)

Use the values in `reference/styles.css`. The accent is a deep emerald (`#1a3d35`) on a warm cream background (`#fbf8ef`). Walnut/brown shows up via instrument photography, not as a UI colour.

```
--bg-primary:   #fbf8ef   (warm cream — page background)
--bg-secondary: #f1ecde   (slightly deeper cream — cards, hero blocks)
--bg-tertiary:  #e5dec8   (deepest cream — image placeholders, dividers)
--text-primary: #1c2e26   (near-black with green undertone)
--text-secondary: #4a5a52
--text-tertiary: #7d8a82
--accent:       #1a3d35   (deep emerald — buttons, headings, links)
--accent-soft:  #d8e3dc   (light green tint — "children welcome" card)
--text-info:    #c89b3c   (warm gold — secondary links like "See all →")
```

Footer is inverted: `#1a3d35` background, cream text.

### Typography

- **Cormorant Garamond** (Google Fonts) for serif: page titles, brand wordmark "SAZ SAZ", section headings, italic accents
- **System sans-serif stack** for body text (Apple system / Helvetica Neue / Arial fallback)
- **Vazirmatn** (Google Fonts) for Farsi/Persian script throughout (logo, instrument names, Hafez line)

Headings are serif, body is sans, Persian text uses Vazirmatn. See `reference/styles.css` for exact sizes and weights — copy them faithfully.

### Logo

Calligraphic Farsi "ساز ساز" stacked above English "SAZ SAZ" wordmark, with a small geometric mark above. The current wireframes use a placeholder quatrefoil SVG — **leave it as a placeholder component**. Ostad will commission a real calligraphic logo later. Make the logo a self-contained `<Logo />` component so it's a one-line swap when ready.

### Layout patterns

- Site header is **centred** (logo + wordmark stacked, nav below) on Home; **compact** (smaller logo, smaller nav) on inner pages. Both variants are in the wireframes.
- Page max-width around 720–800px content area. The site reads more like an editorial site than an e-commerce template.
- Sections separated by `0.5px solid var(--border-tertiary)` hairlines, not heavy borders.
- Cards use `var(--bg-secondary)` with no border by default. Bordered cards (`--border-tertiary`) are used for instrument product cards.
- Buttons: primary is `--accent` filled, outline is white-with-border for secondary actions.
- Form inputs are placeholders styled like the rest — soft cream background, hairline border, small text.

---

## Per-page notes

### Home (`/`)

- Centred full brand header at top (logo + Farsi + English + "Persian Music School · North London")
- Hero block: image placeholder (instruments lined up on a Persian rug — real photo coming from Ostad), then heading "Persian music lessons, instruments and repairs", subtitle "North London · Tar, setar, santur, tonbak, daf, saz", "Browse instruments →" button
- A coloured strip with one Hafez line in Farsi: `در موسیقی ایران، نوای جان است و بس` attributed to `— حافظ` — accent-soft background
- "A short word from Ostad" — his name, 2–3 sentence intro paragraph, "Read more →" link to /about
- Featured instruments — 3 cards from the catalogue. These should pull the 3 most recent published instruments from Sanity automatically
- Lessons & Repairs — two cards linking to those pages
- Contact CTA — phone, email, "Get in touch" button
- Inverted footer

### About (`/about`)

- Compact header
- Centred title block: "About" overline, "Alireza Keshavarz" heading, Farsi name "علیرضا کشاورز", subtitle "Teacher, repairer and player of Persian instruments — north London"
- "In his own words" section — long paragraph (Ostad will send)
- "The workshop" — heading, short blurb, 1 wide photo + 2 detail photos (placeholders for now)
- "How I teach" — heading, blurb, then a bordered list of teaching principles (4–5 bullets, content from Ostad)
- Contact CTA card at the bottom

**No portrait photo, no "Who I learned from" section, no "Hear him play" section.** These were in earlier drafts but Ostad explicitly removed them.

### Instruments catalogue (`/instruments`)

- Compact header
- Hero: "Instruments" + intro paragraph
- Filter pills row — "All" + each instrument family (Tar, Setar, Santur, Tonbak, Daf, Saz). Active pill is filled with accent colour. Clicking filters the grid client-side (no page reload).
- "Available now" grid — 3-column on desktop, 2 on tablet, 1 on mobile. Each card: photo (4:5), instrument name (serif), short description ("Mulberry body · walnut neck"), "Enquire →" link.
- **No prices shown anywhere.** Deliberate — the flow is enquire → Ostad replies with price.
- Cards link to `/instruments/[slug]`
- "Past instruments" — 4-column grid of smaller cards below the divider, sold pieces with year. Photo + caption only, no enquire button.

### Single product page (`/instruments/[slug]`)

- Compact header
- Breadcrumb: `← All instruments / Tar`
- Two-column layout: photo gallery on left (main photo + 4 thumbnails), info on right
- Right column: overline category (Tar), heading (full product name), small subtitle ("Restored by Ostad · available"), 2–3 sentence description from Ostad, specifications table (Body, Neck, Face, Maker, Condition, Includes), audio clip card with a play icon (placeholder for now), then two buttons side-by-side: primary "Enquire about this tar" and outline "WhatsApp"
- Note below buttons: "Ostad will reply within a day or two with the price and to arrange a visit. Collection from north London."
- "Other tars available" section at the bottom — 3 related products from same category

### Lessons (`/lessons`)

- Compact header
- Hero: "Lessons" + intro
- Instruments taught — 3-column grid, each card shows English name + Farsi name (Tar/تار, Setar/سه‌تار, Santur/سنتور, Tonbak/تنبک, Daf/دف, Saz/ساز). **Six instruments, not eight — no kamancheh, no violin.**
- "How lessons work" — 3-column section. Two normal cards (One to one, In person or online) + a **specially styled third card** "Children welcome" with a small uppercase badge "Qualified to teach children", accent-soft background, accent border. The wording about the specific qualification will come from Ostad — leave a clear placeholder.
- Fees table (placeholder £XX values — Ostad will send exact prices)
- "What your first month looks like" — Ostad will send the paragraph and the 4-lesson breakdown
- Contact CTA card

### Repairs (`/repairs`)

- Compact header
- Hero: "Repairs & restoration" + intro
- "What gets repaired" — 2-column grid of cards. The current cards are placeholders. **Ostad will send the actual list and descriptions.** Build the layout, label clearly that content is pending.
- "How it works" — 3-step process (Bring it in / Quote & timeline / Collect when ready)
- "Past work" — before & after gallery, 2-column. Each card has two small square images (before/after) + title + year.
- Contact CTA card

### Contact (`/contact`)

- Compact header
- Hero: "Get in touch" + intro
- Two-column layout: contact form on left, direct contact methods on right (Phone, WhatsApp, Email, Workshop card)
- **Workshop card says only "North London" with subtitle "Full address shared after enquiry." No map embed. No "nearest tube" line.** Ostad doesn't want location detail public.
- "Pay for an agreed lesson or instrument" section with PayPal block: explanatory paragraph + form-style amount/note inputs + yellow PayPal button (`#FFC439` background, `#142C8E` text — PayPal brand colours)
- Footnote: "If you haven't spoken with Ostad yet, please send a message first — he doesn't take payment without an agreed price."

---

## Sanity schema (start here)

Build a Sanity project with one main schema to begin with:

### `instrument` document type

```ts
{
  name: 'instrument',
  fields: [
    title: string (required)                  // "Mulberry tar with walnut neck"
    slug: slug (required, auto from title)
    family: string (select: tar/setar/santur/tonbak/daf/saz/kamancheh/other)
    status: string (select: available/reserved/sold)
    isPast: boolean (default false)            // true = lives in archive
    shortDescription: string                   // shown on cards: "Mulberry body · walnut neck"
    description: text                          // Ostad's paragraph
    photos: array of image (with hotspot, alt text)
    audioClip: file (optional, accepts mp3/m4a)
    specs: object {
      body, neck, face, maker, condition, includes  // all optional strings
    }
    soldYear: number (optional, only when isPast=true)
    publishedAt: datetime (default now)
  ]
}
```

Site reads from Sanity at build time (Astro `getStaticPaths`). Add an ISR-style revalidation or rebuild webhook so new instruments appear without manual deploys — there are docs for this in Sanity's Astro integration guide.

Optionally add a `repair` document type later for the before/after gallery (fields: title, year, beforeImage, afterImage, description). Not blocking for v1 — can ship the repairs page with hardcoded examples first.

---

## What Ostad is sending separately

These should all be content-collection placeholders for now. They're coming via WhatsApp:

- "How I teach" paragraph (About page)
- "If you've never played before" paragraph (Lessons page)
- The exact name of his children-teaching qualification (Lessons page)
- The real list of repair services with descriptions (Repairs page)
- Fee prices (Lessons page)
- PayPal email/PayPal.me link (Contact page)
- Real photographs (workshop, instruments, before/after)
- Final logo (calligraphic Farsi commission, not done yet)

Mark each of these clearly in code with a `TODO: pending content from Ostad` comment so they're easy to grep later.

---

## Repository layout I'd suggest

```
saz-saz/
├── src/
│   ├── components/
│   │   ├── Logo.astro           // placeholder mark + wordmark, easy to swap
│   │   ├── SiteHeader.astro     // takes a `variant` prop: full | compact
│   │   ├── SiteFooter.astro
│   │   ├── HafezBand.astro      // homepage strip
│   │   ├── InstrumentCard.astro
│   │   ├── FilterPills.astro    // client-side filter
│   │   └── ContactForm.astro
│   ├── layouts/
│   │   └── Page.astro           // wraps everything, loads fonts + styles
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── instruments/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── lessons.astro
│   │   ├── repairs.astro
│   │   ├── contact.astro
│   │   └── api/
│   │       └── contact.ts       // serverless function for form submissions
│   ├── styles/
│   │   ├── tokens.css           // CSS variables from reference/styles.css
│   │   └── global.css
│   └── lib/
│       └── sanity.ts            // Sanity client
├── public/
│   └── (favicon, og image, etc.)
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
└── package.json
```

---

## Build order — what to do first

1. **Scaffold the project**: `npm create astro@latest saz-saz -- --template minimal --typescript strict`, add Tailwind, add Sanity client. Don't add the Sanity Studio yet — set up the client to read from the dataset and we'll set up Studio in a separate workspace later.
2. **Build the design system**: copy `reference/styles.css` into `src/styles/tokens.css`. Set up the Cormorant Garamond + Vazirmatn font links in the layout. Confirm the colours match the wireframes.
3. **Build shared components**: Logo (placeholder), SiteHeader (both variants), SiteFooter, HafezBand.
4. **Build the static pages**: Home → About → Lessons → Repairs → Contact. These have no dynamic content, just layout + placeholder copy. Match the wireframes closely.
5. **Build the catalogue with hardcoded data first**: a `src/data/instruments.ts` file with 4–5 sample instruments. Build `/instruments` (grid + filter) and `/instruments/[slug]` (product page).
6. **Swap hardcoded data for Sanity**: once the layout is right with mock data, point the same components at Sanity instead. This is the standard "build with mocks, swap later" pattern — much faster than fighting CMS schemas before the layout is right.
7. **Contact form**: simple POST to a serverless function that sends an email via Resend or similar. Honeypot for spam, no captcha.
8. **PayPal button**: use PayPal's hosted button generator with his account once he sends the credentials. Renders as a button; no SDK needed for basic "pay" functionality.
9. **Deploy to Vercel** under a temporary subdomain (e.g. `sazsaz.vercel.app`). Get Aryan's review, then Ostad's review, then DNS swap.

---

## Things to be careful about

- **Persian/Farsi rendering**: Vazirmatn handles `direction: rtl` correctly, but make sure body text containers don't accidentally apply RTL to Persian-name-only contexts. The `.farsi` utility class sets `direction: rtl` explicitly — use it on standalone Farsi strings.
- **No fake content in production**: every placeholder `[ photo ]` or `Lorem ipsum`-style text must either be replaced by real content from Ostad or replaced with a polite "Coming soon" message before launch. Don't ship dashed-border placeholder boxes to a live site.
- **Mobile**: all the wireframes are desktop. The grids need to collapse cleanly on mobile (3-col → 1-col for instruments, 2-col → 1-col for "How lessons work"). Header should collapse to a mobile menu (hamburger) below ~640px.
- **Accessibility**: alt text on every image, semantic HTML, sufficient contrast (the green palette already passes WCAG AA — verify on the gold link colour which is the borderline one). Keyboard navigation for filter pills.
- **SEO**: title and meta description per page, structured data on product pages (`Product` schema), open graph image, sitemap, robots.txt.
- **No analytics with cookies unless we add a consent banner**: use Plausible or Vercel Analytics (cookieless) if any tracking is needed.

---

## Open questions to flag if they come up

- Logo design — should be commissioned separately, not built by Claude Code. Placeholder is fine for the build.
- Sanity Studio deployment — separate workspace, not part of the website repo. Hosted at `sazsaz.sanity.studio` or similar. Out of scope for v1 build.
- Persian-language version of the site — discussed but deferred. Don't build it now, but **structure routes and content collections so a future `/fa/...` path tree is feasible**.

That's the brief. Wireframes in `wireframes/`. Design tokens in `reference/styles.css`. Start with step 1 in the build order.
