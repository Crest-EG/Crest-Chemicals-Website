# Content guide

The site content is maintained in the `content/` folder. Keep product facts tied to Crest's approved source material; do not infer ingredients, application rates, safety periods, packaging, origin, or technical links.

## Brand files

The supplied logo files are normalized in `public/brand/`: `Refrences/Sized Logo/Logo.svg` → `crest-mark.svg`, `logo with text.svg` → `crest-wordmark.svg`, `512 - 512.ico` → `favicon.ico`, `180 - 180.png` → `apple-touch-icon.png`, and the 192/512 PNGs → `icon-192.png` / `icon-512.png`.

## Products

Edit `content/products.ts`. Each catalog item has a permanent three-digit ID, category, optional pesticide subtype, Arabic name, English name, and catalog order. Do not reuse or renumber IDs after publication. The 68 initial entries use the Arabic catalog names and the English brand names currently listed in the website plan.

Technical fields belong on that same product object. Add only facts verified against a Crest product sheet. Empty sections are intentionally omitted by the product detail page. Set `featured: true` to include a product on the landing page; no more than six are shown. Run `npm run validate:content` after edits.

Packshot files live at `public/products/<id>/main.webp` and `public/products/<id>/thumb.webp`. A `main.png` or `thumb.png` is also accepted. Keep the background transparent and use the same angle and lighting across products. Adding these files and rebuilding is enough; no component or data changes are required. Until real images are supplied, the site uses neutral package illustrations in Crest colors. `npm run validate:content` reports how many product images still use placeholders without failing the build.

## Translations

Visible interface text belongs in `content/strings/ar.ts` and `content/strings/en.ts`. Keep their shapes aligned with `content/strings/types.ts`; TypeScript checks for missing translations.

## Trials and suppliers

When verified trial records are provided, add an object to `content/trials.ts` with a unique ID, YouTube video ID, bilingual title/crop/result, and an optional product ID. Optional muted preview clips go in `public/trials/` and should be 5–8 seconds and under 1 MB. The landing-page section stays hidden while the list is empty.

When supplier identities and individual logos are provided, add records to `content/suppliers.ts` and store each logo under `public/suppliers/`. The About-page agencies section stays hidden while the list is empty. Do not crop logos out of the combined catalog artwork or add unverified names, countries, or details.

## Site pages and lead logging

Edit the bilingual page copy in `content/strings/pages.ts`. Contact details live in `site.config.ts`; verify them before publishing changes. The privacy and terms pages currently use neutral general wording because approved legal source text has not been supplied.

The contact form reuses the quote form. To enable spreadsheet logging, follow `docs/DEPLOY.md` and configure `NEXT_PUBLIC_LEADS_WEBHOOK_URL`. The Apps Script source is `docs/leads-apps-script.gs`; submissions still open the selected WhatsApp or email channel if no webhook is set.

## Search Console

Set `searchConsoleVerification` in `site.config.ts` to the Google verification token to emit its verification metadata on both locale roots.
