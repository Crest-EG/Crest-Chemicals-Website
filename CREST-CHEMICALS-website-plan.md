# Crest Chemicals — Website Build Plan (for the coding agent)

Read this file fully before writing code. Be token-efficient: don't re-explain the plan back, don't re-read files you just wrote, batch related edits.
Work in phases (§17). **Stop at the two review points** and summarize in ≤10 lines. Never block on a missing input — use the fallbacks in §16.

---

## 1. Project

New bilingual (Arabic default + English) marketing site for **Crest Chemicals — كرست للكيماويات** (short: Crest), replacing the WordPress site at `crest-chemicals.com`.
Crest imports agricultural inputs (pesticides, growth regulators, fertilizers, salinity treatments) from leading agencies worldwide, under its own brand "Crest", and sells them in Egypt: clean imported product at a local price, flexible payment (buy now, pay in installments or later), and field technical support from agricultural engineers who visit farms.

**Approved claims only** (don't add numbers, years, certifications, client counts, delivery or registration claims):
1. Imported, clean products under the Crest brand, sourced from leading agencies around the world.
2. Local price.
3. Flexible payment: buy today, pay over installments or after a period.
4. Field technical support by agricultural engineers who visit farms and farmers.
5. Respectful market dealing and product availability.

Source sentence (AR): "توفير مستلزمات الإنتاج الزراعي والمخصبات والأسمدة الزراعية والمبيدات من خلال الاستيراد من أفضل الوكالات في العالم".

**Hard rules**
- Frontend only. No backend, no admin panel, no auth, no database.
- No prices anywhere on the site.
- Must **not** look like a WordPress/template site: custom composition, custom shelf visuals, consistent spacing and type scale, no repeated generic icon-in-circle card grids.
- Never invent agrochemical data: composition, usage rates, PHI, safety text. If missing, leave empty and **hide that section** (§8.4).
- No visible placeholder text (lorem, TODO, "coming soon") in production output.

## 2. Stack

- Next.js (latest stable, App Router) + React + TypeScript + Tailwind CSS. Pin versions.
- `output: 'export'` (static), `trailingSlash: true`, `images: { unoptimized: true }`. Verify every feature below works under static export (no middleware, no server actions, no Next i18n routing, no `next/image` optimizer).
- Animation: `motion` (Framer Motion). Prefer CSS (`position: sticky`, `@starting-style`, scroll-driven) where it is enough. No scroll-hijacking. Honor `prefers-reduced-motion`.
- Icons: `lucide-react`. Fonts via `next/font` (self-hosted at build).
- Hosting: Cloudflare Pages (§15). Local: `git init` only; the user pushes to GitHub himself.

## 3. Languages, RTL

- Arabic is default at `/` (like the old, Arabic-only site), English at `/en/`. One set of page components shared by both locales.
- `<html lang dir>` per locale; use **logical CSS properties** (`margin-inline-start`, `ps-*`, etc.) so RTL/LTR mirror correctly, including mega menu, shelves, zoom panel, tables, arrows.
- All visible text lives in `content/strings/ar.ts` and `en.ts`, fully typed — a missing key fails the build. No hard-coded text in components.
- Language switcher (header + footer) goes to the **equivalent page** in the other locale. No automatic redirect by browser language (SEO). Western digits (0-9) in both languages.
- Names: AR "كرست للكيماويات", EN "Crest Chemicals".
- Fonts: one Arabic family + one Latin family max, ≥3 weights, great Arabic readability (e.g. IBM Plex Sans Arabic / Cairo / Tajawal / Noto Kufi class). Agent picks and keeps it consistent.

## 4. Brand & design rules

**Logo pack** (user drops files in `public/brand/`; normalize filenames to kebab-case and document the mapping): `Logo.svg` (mark), `logo with text.svg`, `250 - 100.svg`, `1000 - 400.svg`, `mark 128 - 128.svg`, `512 - 512.svg/.png/.ico`, `192 - 192.png`, `180 - 180.png`.
Use: header = wordmark; favicon = ico + svg; apple-touch-icon = 180; manifest icons = 192/512 (icons only, no PWA behavior); OG fallback. Check the SVGs for **baked-in white backgrounds**; if present make transparent variants without changing the mark's colors. Footer is dark, so use the circular mark + live-text company name there (the wordmark text is dark).

**Colors (tokens, no others)**
- `--crest-navy: #24408A`, `--crest-sky: #41BBEC`, gradient `linear-gradient(135deg, #24408A, #41BBEC)` — one blended gradient, never one color per element.
- `--crest-ink`: a very dark shade of the navy for text/footer (agent derives it; same hue).
- White `#FFFFFF`, plus light tints of the brand blue for surfaces/borders.
- Proportion: **60% white / 30% gradient / 10% dark navy-ink**. No brown, no other hues.
- Contrast: white text only over the navy end of the gradient. White on `#41BBEC` is ~2.2:1 (fails). Over the sky end use ink text or add a navy scrim. All text must pass WCAG AA.

**Motion** (subtle, tasteful): reveal-on-scroll; visible transition between landing sections using the "stacked sections" effect from the reference (§Appendix C); hover micro-interactions; menu and zoom transitions described below. Everything must degrade gracefully with reduced motion and on low-end phones.

**References** are inspiration for layout/motion/feel only. Never copy assets, text or exact layouts. Brand tokens always win.

## 5. Routes (each exists in AR and EN)

| Route | Page |
|---|---|
| `/` | Landing |
| `/products/` | Shelves, all products |
| `/products/category/<category>/` and `/products/category/pesticides/<subtype>/` | Same shelves component with filter preselected, pre-rendered (SEO) |
| `/products/<id>/` | Product detail (pre-rendered; also opened as zoom overlay from shelves) |
| `/about/` | About + global agencies |
| `/contact/` | Contact + form + map + FAQ |
| `/privacy/`, `/terms/` | Legal |
| 404 (`not-found`) and error page | Branded, with links home/products, `noindex` |

Categories (slug · AR · EN): `pesticides` المبيدات · Pesticides; `growth-regulators` منظمات النمو · Growth Regulators; `fertilizers` الأسمدة · Fertilizers; `salinity-treatments` معالجات الملوحة · Salinity Treatments.
Pesticide subtypes: `nematicides` المبيدات النيماتودية; `fungicides` المبيدات الفطرية; `insecticides` المبيدات الحشرية; `acaricides` المبيدات الأكاروسية; `herbicides` مبيدات الحشائش.
**URL policy (clean URLs, nothing inherited from the old site):**
- Product URLs use the **product ID**, never the name: `/products/<id>/`. The ID is a 3-digit number (`001`–`068`) assigned **once** from the current catalog order, stored in the data file, never changed or reused (renaming a product never breaks its URL). If Crest already has an internal product code (e.g. the Odoo internal reference), use that code as the ID instead so the site and the ERP match.
- Category URLs stay readable English (`/products/category/pesticides/fungicides/`). Everything lowercase, ASCII only, trailing slash, no query strings for navigation, no Arabic percent-encoded paths.
- English at `/en/…` mirrors the same paths.

No careers/news/blog pages. Single footer on every page.

## 6. Global UI

**Header** — sticky, solid white (blur on scroll); wordmark at start; nav: Home, Products (mega menu), About, Contact; language switch; primary CTA "Request a quotation" (opens quote dialog).

**Products mega menu (desktop)**
- Opens on hover (intent delay ~120ms, close delay ~150ms), also on click/Enter/focus.
- Left rail: the 4 categories (+ "All products"). Right panel: the products of the **hovered** category, switching with a light fade/slide (150–200ms, tiny stagger). Panel height must not jump (animate height or fix it).
- Pesticides: products grouped under the 5 subtype headings, multi-column.
- Clicking a category title → its category page; clicking a product → `/products/<id>/`. Closes on Esc/route change. Fully keyboard-accessible. Mirrors in RTL.
- Mobile/tablet: hamburger drawer with accordions (category → subtype → products), collapsed by default (hover doesn't exist on touch).

**Footer** (one for all pages) — mark + company name, 1–2 line description, quick links (Home, Products, About, Contact, Privacy, Terms), the 4 categories, contact block (phones, email, address), social icons, copyright (© current year).

**Quote dialog** — one reusable component `QuoteDialog` (§10), opened from header CTA, product page, landing CTA band; the contact page embeds the same form inline.

## 7. Landing page (order)

Sections reveal/transition per §4. Copy is written by the agent from the approved claims (§1), short and confident, AR and EN, kept in strings files for later editing.

1. **Hero** — design from the user's reference (Appendix C2). Message: imported clean quality · local price · support in the field. Draft AR headline: "مستلزمات إنتاج زراعي مستوردة… بجودة نظيفة وسعر محلي". CTAs: Browse products (`/products/`), Request a quotation (dialog).
2. **About (short)** — 2–3 sentences + link to `/about/`. No statistics unless real numbers are supplied.
3. **Categories** — 4 cards (name, one line, product count computed from data) → category pages; hover animation.
4. **Featured products** — a compact single-shelf strip sized to the section (6 items, `featured: true`, fallback: first item of each category); "View all products" link. Design per Appendix C4.
5. **Why Crest + services** — the approved claims as 4–5 pillars (technical support, flexible payment, availability/supply, import sourcing, local price). Not a generic icon grid.
6. **Field trials** — §11. Hidden entirely when there are no trials.
7. **Global agencies** — grayscale logo marquee/grid linking to About (hover → color). Hidden if no logos.
8. **CTA band** — gradient (navy side behind text). "Talk to our agricultural engineers": buttons Request a quotation + WhatsApp.
9. **Footer.**

## 8. Products

### 8.1 Shelves page (`/products/`)
- Top: title + tabs **All / Pesticides / Growth Regulators / Fertilizers / Salinity Treatments** (with counts). Tabs are sticky under the header. Choosing Pesticides reveals a second chip row for the 5 subtypes. Tabs filter what is shown on the shelves; **category names are not drawn on the shelves**.
- Tab change: products animate (layout transition), URL updates to the matching category route without a full reload, scroll resets to the top of the shelves.
- Shelves: rows scroll **vertically** (not all in one view). Desktop ≥1280: 5 per row; ≥1024: 4; tablet: 3; mobile: **2 columns, each product on its own small shelf with the name underneath**. Cell = packshot on a shelf + product name (current locale). Nothing else.
- Visual: light scene — wall from white to a faint brand-blue tint with soft vignette; thin frosted-glass shelf plank with soft shadow and edge highlight; soft contact shadow under each packshot; subtle brand-gradient glow behind the hovered product. Hover: product lifts slightly.
- ~68 products: thumbnails ≤400px WebP, lazy-loaded, `content-visibility: auto` per row, reveal rows with IntersectionObserver (don't animate everything at once), zero layout shift.

### 8.2 Opening a product (no new-page feel on desktop)
**Desktop:** click → shared-element zoom (`layoutId` on the packshot): the packshot scales/moves to the main area of an overlay, the shelves recede with a blur, and the detail panel slides in from the side (mirrored in RTL). Prev/next via arrows, ←/→ keys and swipe, cycling through the *currently filtered* list, with the neighbouring packshots peeking from the edges. Close via X, Esc, backdrop click or browser Back.
**URL:** opening updates the URL to `/products/<id>/` (history API) and closing restores the previous URL. Opening the URL directly renders a full pre-rendered page with the same content (SEO + WhatsApp sharing).
**Mobile:** tap navigates to the full detail page (short fade/slide or View Transitions API). Layout: title block → large packshot on a shelf → info sections as accordions → sticky bottom bar with Request quotation + Technical Sheet.
**Implementation:** try Next.js parallel + intercepting routes; if they don't work under `output: 'export'`, use client state + `history.pushState` + the pre-rendered `/products/[id]/` pages. Verify with a real static build. Acceptance criteria: animation without page reload, correct URL at all times, direct URL works, Back/Esc/focus trap correct, keyboard + screen-reader usable.

### 8.3 Packshot images
User supplies later: transparent-background WebP/PNG packshots (same angle and lighting) at `public/products/<id>/main.webp` (≤1200px tall) and `thumb.webp` (≤400px). Dropping files in must work with **zero code changes**. Until then, generate neutral placeholder packshots as SVG in brand colors by `pack` type (`bottle | jug | bag | box | sachet`). The build prints a report of products with missing images (does not fail).

### 8.4 Product detail content
Render each section only if data exists. Bilingual.
- Header: type label (e.g. مبيد فطري / Fungicide), name AR + EN, short description.
- **Composition**: one row per compound with its amount/percentage; formulation (e.g. WDG 80%).
- Properties · Mode of action · Advantages (bullets) · Mixing compatibility.
- **Usage**: two separate tables with these exact titles — "توصيات وزارة الزراعة / Ministry of Agriculture recommendations" (crop, pest/target, rate, PHI) and "بعض التوصيات العالمية للمادة الفعالة / Global recommendations for the active ingredient" (crop, target, rate). Never merge them. Tables become stacked cards on mobile.
- **Packaging**: sizes (e.g. 1 L, 500 ml, 10 kg), origin (e.g. "Made in India").
- Buttons: **Request quotation** (primary; opens the dialog prefilled with the product and optional pack size) and **Technical Sheet** (secondary, next to it; opens the product's Google Drive link in a new tab with `rel="noopener"`; hidden if no link).
- Related products: 4 from the same category/subtype, varied (not the same set on every page).
- Dev-only fixture: one `__demo` product with every field filled, available **only in development**, to verify layouts. It must not exist in the production build.

### 8.5 Data model (`content/products.ts` or JSON + zod schema)

```ts
type Bilingual = { ar: string; en: string };
type UsageRow = { crop: Bilingual; target: Bilingual; rate: Bilingual; phi?: Bilingual };

interface Product {
  id: string;              // short, stable, language-neutral, never changes or gets reused; the only thing in the product URL
  order: number;           // catalog order
  category: 'pesticides' | 'growth-regulators' | 'fertilizers' | 'salinity-treatments';
  subtype?: 'nematicides' | 'fungicides' | 'insecticides' | 'acaricides' | 'herbicides'; // pesticides only
  name: Bilingual;
  typeLabel?: Bilingual;
  summary?: Bilingual;
  composition?: { ingredient: Bilingual; amount: string }[];
  formulation?: string;
  properties?: Bilingual;
  modeOfAction?: Bilingual;
  advantages?: Bilingual[];
  mixingCompatibility?: Bilingual;
  usageMinistry?: UsageRow[];
  usageGlobal?: UsageRow[];
  variants?: { size: string }[];
  origin?: Bilingual;
  technicalSheetUrl?: string;
  pack?: 'bottle' | 'jug' | 'bag' | 'box' | 'sachet';
  featured?: boolean;
  seo?: { title?: Bilingual; description?: Bilingual };
}
```
- Validate with zod at build (`npm run validate:content`); fail on schema errors, warn on gaps.
- Seed the file with the 68 products in Appendix A (Arabic names, category, subtype, order; IDs assigned per §5). Everything else stays empty until the user's data file arrives; then the agent only maps/formats it.
- Write `docs/CONTENT_GUIDE.md`: how a non-developer adds/edits a product, a trial, a supplier.

## 9. About, Contact, FAQ, legal

**About** — who Crest is (approved claims), how technical support works (engineers visit farms), **global agencies** grid (logos + country caption, from `content/suppliers.ts` + `public/suppliers/`). Vision/mission/values only if the user supplies text; otherwise omit (never filler).

**Contact** — contact cards, social links, map, inline quote form, FAQ.
- Phones: `(+2) 03 4277562` and `(+2) 01099887702` (`tel:` links in international format), email `info@crest-chemicals.com`, WhatsApp button.
- Address AR: عمارات بانوراما (د)، نهاية كوبري 14 مايو، سموحة، الإسكندرية. EN: Panorama Buildings (D), end of 14th of May Bridge, Smouha, Alexandria, Egypt.
- Map: lazy-loaded embed `https://maps.google.com/maps?q=31.2101152,29.9621744&z=16&output=embed` + button "Open in Google Maps" → `https://maps.app.goo.gl/x6yigG8QXXJu8n3C6`.
- **Do not display working hours.**
- FAQ (accordion, 6–8 items), answers strictly from the approved claims: what Crest is; how to request a quotation; deferred/installment payment; engineers' farm visits; where to get technical sheets; where products are sourced from; how to reach us. No delivery, price or registration claims.

**Privacy / Terms** — the user will supply the source text (copied from the old site). The agent only formats it (headings, spacing, TOC) and translates if one language is missing; do not change legal meaning. Until then a structured page with generic, clearly neutral wording and no invented legal specifics.

## 10. Lead form (no backend)

Component `QuoteForm` inside `QuoteDialog` and on `/contact/`. Fields: name (required), phone **or** email (at least one), message (required on contact; optional in a product quote), product (prefilled/optional select), pack size (optional, shown when a product is selected), channel radio: **WhatsApp / Email**.
On submit (single click, button disabled while working):
1. **Synchronously** open the chosen channel (so mobile popup blockers don't interfere): WhatsApp `https://wa.me/201099887702?text=<encoded summary>` or `mailto:info@crest-chemicals.com?subject=…&body=…`.
2. In parallel, log the lead to a Google Sheet via Apps Script web app: `fetch(NEXT_PUBLIC_LEADS_WEBHOOK_URL, { method:'POST', mode:'no-cors', keepalive:true, headers:{'Content-Type':'text/plain'}, body: JSON.stringify(payload) })`. Never wait on it; never show an error if it fails.
3. Show a success state in the dialog.
Payload: timestamp, locale, source page URL, name, phone, email, message, product, pack size, channel. Add a honeypot field and basic validation. If the env var is empty the form still works (no logging).
Deliver `docs/leads-apps-script.gs` (creates the sheet header on first run, appends rows) and setup steps in `docs/DEPLOY.md`. This is a **new** sheet/script, not shared with other Crest sites. Include a short consent line linking to the Privacy page.

## 11. Field trials ("التجارب")

Data in `content/trials.ts`:
```ts
{ id, youtubeId, title: Bilingual, crop: Bilingual, product?: id, result: Bilingual, preview?: 'file.webm' }
```
- Card: preview/thumbnail + crop + product + result line.
- Hover (desktop): plays the short **muted looping preview clip** from `public/trials/<preview>` (5–8 s, WebM/MP4 ≲1 MB). Mobile: preview plays while the card is in view. No preview file → show the YouTube thumbnail (`https://i.ytimg.com/vi/<id>/hqdefault.jpg`).
- Click: lightbox with the **full video** from YouTube using `youtube-nocookie.com`; the iframe is created **only on open** (no page weight at load). Focus trap, Esc to close.
- Adding a trial = adding one object to the file (+ optional preview file). No component changes. Section hidden when the array is empty.

## 12. SEO

- Unique title + meta description per page per locale (from content files; product pages from product data with a sane template fallback).
- `hreflang` ar / en / x-default (→ AR) and canonical on every page.
- Static `sitemap.xml` (all URLs, with alternates) and `robots.txt` (allow all, link the sitemap). 404 and error pages `noindex`.
- JSON-LD: `Organization` (names AR/EN, logo, url, address, phones, email, `sameAs` socials), `WebSite`, `BreadcrumbList`, `Product` (name, description, image, brand "Crest", category; **no price/offers**).
- OG/Twitter: default 1200×630 branded image (logo on gradient) + product image when available.
- Semantic HTML, one `h1` per page, real alt text (product/supplier names), descriptive link text.
- Use natural Arabic and English terms in copy and headings (مبيدات، أسمدة، منظمات نمو، معالجات الملوحة، مستلزمات الإنتاج الزراعي، استيراد، الإسكندرية، مصر) — no keyword stuffing.
- Config slot for a Search Console verification meta tag. No analytics for now.

## 13. Old site

Not used as a source and no redirect map. The old WordPress site had little traffic, so nothing is inherited: no `_redirects` for old URLs. Unknown or old URLs land on the branded 404 page, which links to Products and Contact.

## 14. Quality bar

- Lighthouse mobile ≥90 performance, ≥95 accessibility/SEO/best practices. LCP image preloaded; CLS ≈ 0; fonts `swap` + subset; lean JS; `dvh` not `vh`.
- Keyboard + screen-reader support for mega menu, shelves, zoom overlay, dialogs, accordions (focus trap/restore, ARIA).
- Test at 360, 768, 1280, 1920 in both RTL and LTR; last 2 versions of Chrome, Safari (incl. iOS), Edge, Firefox.
- No console errors, no dead links, no layout shift when switching language or tabs.

## 15. Build & deploy (Cloudflare Pages)

- `next.config`: `output: 'export'`, `trailingSlash: true`, `images.unoptimized: true`. Scripts: `dev`, `build`, `validate:content`. Add `.nvmrc`.
- `public/_headers`: long cache for hashed assets, basic security headers, CSP allowing `youtube-nocookie.com` frames, `i.ytimg.com` images, the Google Maps embed, and the Apps Script endpoint.
- `docs/DEPLOY.md` (short, step by step): push to GitHub → Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → preset **Next.js (Static HTML Export)**, build `npx next build`, output `out`, env `NEXT_PUBLIC_LEADS_WEBHOOK_URL` and `NODE_VERSION` → review on the temporary `*.pages.dev` URL → attach the custom domain last.
- **Warning to include in DEPLOY.md:** `info@crest-chemicals.com` runs on the same domain. Don't change nameservers/DNS until the email records (MX, SPF, DKIM) are copied exactly into Cloudflare DNS; otherwise email stops.

## 16. Inputs the user will supply later (use these fallbacks meanwhile)

| Input | Fallback until supplied |
|---|---|
| Logo pack files | Use the names in §4; stub with the mark |
| Design references (hero, stacking, landing products, menu, images) — Appendix C | Build from the written rules in this plan |
| Product data file (EN names, composition, usage, PHI, variants, origin, sheet links) | Seed from Appendix A; hide empty sections |
| Packshot images | Generated SVG placeholders by `pack` type |
| Technical-sheet Drive links | Button hidden |
| Trials (YouTube IDs, preview clips) | Section hidden |
| Supplier logos as individual SVG/PNG (+ names) | Section hidden (do not slice the composite image) |
| Privacy / Terms text | Neutral structured pages |
| Vision / mission text | Omitted |
| Apps Script URL | Form works without logging |

## 17. Phases

- **P0 Foundation** — scaffold, tokens, fonts, i18n + strings, content schema + 68-product seed, site config, logo/favicons, `CONTENT_GUIDE.md`.
- **P1 Shell** — header + mega menu, footer, quote dialog, 404/error.
- **P2 Landing** — all sections with the section-transition effect. **→ REVIEW 1 (stop).**
- **P3 Products** — shelves, filters/tabs + routes, desktop zoom, mobile detail, detail content, dev fixture. **→ REVIEW 2 (stop).**
- **P4 Pages & forms** — About, Contact, FAQ, Privacy/Terms, lead form + Apps Script doc, trials.
- **P5 Polish** — SEO, JSON-LD, sitemap/robots, performance/a11y pass.
- **P6 Handoff** — `DEPLOY.md`, content guide check, final report (what's mocked, what's missing, how to add content).

---

## Appendix A — Products (catalog order; verify spelling against the user's data file)

Known English names: MELOX ميلوكس · MENTOFOS منتوفوس · NEMABLOCK نيمابلوك · CUREST كيورست · PERMIT بيرمت · POWERZOL باور زول · VERMEL فيرميل · PYTON بايتون (fungicide, WDG 80%, 10 kg bag, made in India) · THIOCARE ثايوكير.

**Pesticides (36)**
- *nematicides (3):* ميلوكس، منتوفوس، نيمابلوك
- *fungicides (15):* كيورست، بيرمت، باور زول، فيرميل، بايتون، ثايوكير، تراي ديم، فينكسد، فاريان، ماكسزول، فيرجينتر، ديمجرو، سوفاير، برفاتي، بروكرست
- *insecticides (7):* بينومكت، روكسال، دوكارب، ايمجين، كرستبرايد بلس، أوسرين، بابرودفا
- *acaricides (8):* أزيتيك، بولديور، جرينتوكس، كرستادين، بروميتا، بروفورم، مورفوكس، كوباكتر
- *herbicides (3):* كودياك، ماكجين، دوت فارم

**Growth regulators (13):** كرستور، كرست ار اتش، إيبك، ايموجي، كوجيك، بينترو، كونفيرت، اديبون، أكس كلر، سايلكس، فلوجرو، نوريتش أكتيف، أكتيفول تن

**Fertilizers (17):** كابتور، كرست بور، ليمكا بي كي، كالسي كرس، كريبتون، كرست بلاتفورم، كرست لاتو – ك، بوتاسيليم، باور فول مكس، كرست ماكس بلانت أمينو، بلندر اكتيف، كالجين، كرست ميجا، كرست ام جي سي اي، بي ام او كرستر، كرست 19-19-19، كرست 5-8-43

**Salinity treatments (2):** كالوري، كوريكتور فورت

## Appendix B — Site config (`site.config.ts`)

- Names: AR كرست للكيماويات · EN Crest Chemicals
- Email: info@crest-chemicals.com
- Phones: +20 3 4277562 · +20 1099887702
- WhatsApp: https://api.whatsapp.com/send/?phone=201099887702 (form uses `https://wa.me/201099887702`)
- LinkedIn: https://www.linkedin.com/company/crestchemical
- YouTube: https://www.youtube.com/channel/UCYl5RGHaNokP5kiRum3gYYA
- X: https://x.com/crestchemicals
- Facebook: https://www.facebook.com/crest.chemical1
- Map: coordinates 31.2101152, 29.9621744 · https://maps.app.goo.gl/x6yigG8QXXJu8n3C6
- Do **not** reuse anything from the old site's footer (it links another company's socials) or its filler copy.

## Appendix C — Design references (user attaches the images; notes say what to take)

- **C1 — Last Dept. store (products).** Take: one product per small shelf in a grid; clicking zooms into the product while neighbouring products peek from the edges; large title at one side and a details panel at the other; mobile = 2-column grid with the name under each, detail as its own page (title → big product on its shelf → info below). Don't take: the dark palette, price/size/bag UI, bag counter, copy, nav.
- **C2 — Hero:** [attach image] — Take: [user writes].
- **C3 — Stacked sections effect:** [attach image/video] — Take: [user writes].
- **C4 — Landing products section:** [attach image] — Take: [user writes].
- **C5 — Menu / mega menu:** [attach image] — Take: [user writes].
- **C6 — Imagery treatment:** [attach image] — Take: [user writes].
