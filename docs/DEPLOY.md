# Deploying Crest Chemicals to Cloudflare Pages

## 1. Prepare the lead form (optional)

The website's quote and contact forms open WhatsApp or the visitor's email app even when lead logging is not configured. To also log submissions:

1. Create a **new**, standalone Apps Script project for this website. Do not reuse a spreadsheet or script belonging to another Crest site.
2. Copy `docs/leads-apps-script.gs` into the project and run `setup` once. Approve the requested Google Sheets permission. The function creates a spreadsheet and a `Leads` tab with the required header row; note the spreadsheet URL.
3. Choose **Deploy → New deployment → Web app**. Set **Execute as** to your account and access to the audience intended to submit the public website form. Deploy and copy the web-app URL.
4. In Cloudflare Pages, set `NEXT_PUBLIC_LEADS_WEBHOOK_URL` to that URL for the production environment. This endpoint is public client configuration, not a secret. Redeploy after changing it.

The form uses a fire-and-forget `no-cors` request. It does not wait for or display a logging result. Verify the setup by submitting a test enquiry and checking the new spreadsheet row.

## 2. Build and preview

1. Push the repository to GitHub.
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git** and select the repository.
3. Choose the **Next.js (Static HTML Export)** framework preset.
4. Set:
   - Build command: `npx next build`
   - Build output directory: `out`
   - `NODE_VERSION`: `22.18.0` (also recorded in `.nvmrc`)
   - Optional `NEXT_PUBLIC_LEADS_WEBHOOK_URL`: the Apps Script web-app URL from step 1.
5. Deploy and review the temporary `*.pages.dev` address. Check Arabic and English pages, forms, product routes, the map embed, and the sitemap before connecting the custom domain.

Next.js is configured with `output: "export"` and `trailingSlash: true`; the export is static and contains no server runtime.

## 3. Connect the custom domain carefully

Add the custom domain in Cloudflare Pages only after the preview is verified. **`info@crest-chemicals.com` uses the same domain. Do not change nameservers or DNS until the existing email records are copied exactly into Cloudflare DNS.** Preserve and verify the MX, SPF, DKIM (and any DMARC) records first; otherwise email delivery may stop.

## Search Console

To add Google's verification meta tag, set `searchConsoleVerification` in `site.config.ts` to the verification token provided by Search Console, then rebuild and deploy. No analytics are installed.
