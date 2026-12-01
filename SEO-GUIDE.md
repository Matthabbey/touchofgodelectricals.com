# SEO guide — Touch of God Electrical Installation

## What is already done on the website

| Item | Where |
| --- | --- |
| Real domain `https://www.touchofgodelectricals.com` used for canonical links, sitemap, robots and schema | `lib/site-config.ts` (`siteUrl`) |
| Search-friendly titles and descriptions ("Electrician in Lagos…", mentions Ajah and Lekki, phone number) | `app/layout.tsx`, `app/about/page.tsx` |
| 19 local keywords (electrician in Ajah, inverter installation Lagos, CCTV installation Lekki, …) | `lib/content.ts` (`seoKeywords`) |
| Structured data: Electrician / LocalBusiness (phones, email, address, CAC number, CEO, services, areas served), WebSite, FAQPage, Breadcrumb | `lib/schema.ts` |
| Social share image 1200×630 for WhatsApp, Facebook, X and LinkedIn previews | `public/images/og-image.jpg` |
| Sitemap with image entries, robots.txt, web app manifest | `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts` |
| CAC registration number in the footer (trust signal) | `components/Footer.tsx` |

After any change: `npm run build` then `npx wrangler deploy`.

## Do these next (in order of impact)

1. **Google Business Profile** (biggest win for "electrician near me").
   Go to business.google.com → add "Touch of God Electrical Installation", category **Electrician**
   (add Solar energy equipment supplier, Security system installer as extra categories).
   Use the same name, phone (0808 719 1615) and address as the website — consistency matters.
   Add the website link, opening hours, 10+ real job photos, and the services list.
   Then paste the Google Maps share link into `mapsUrl` in `lib/site-config.ts`.
2. **Google Search Console** → search.google.com/search-console → add property
   `https://www.touchofgodelectricals.com` → verify with the HTML meta tag option. Paste the code into
   the `verification` line in `app/layout.tsx` (it is commented out), rebuild, deploy, then click Verify.
   Then submit `https://www.touchofgodelectricals.com/sitemap.xml` under Sitemaps.
3. **Bing Webmaster Tools** → bing.com/webmasters → "Import from Google Search Console" (one click).
4. **Reviews**: after every job, send the client the Google review link on WhatsApp. Reviews are the
   strongest local ranking factor. Copy real ones (with permission) into `testimonials` in `lib/content.ts`.
5. **Fill the placeholders** in `lib/site-config.ts`: `workingHours`, `mapsUrl`, the direct Facebook page URL,
   TikTok and LinkedIn. Add opening hours to the schema once they are real.
6. **Real project photos**: replace the illustrations in `public/images/projects/` with real photos and
   descriptive file names (e.g. `5kva-inverter-installation-lekki.jpg`) and alt text that says what and where.
7. **Directory listings** with the same name/phone/address: VConnect, Nigeria Business Directory (BusinessList.com.ng),
   Finelib, Jiji (services), Facebook page, Instagram bio link.
8. **Optional later**: a page per service (e.g. `/solar-inverter-installation-lagos/`) and per area
   (e.g. `/electrician-lekki/`) ranks better than one page covering everything. Ask and these can be added.

## Check it is working

- Rich results test: https://search.google.com/test/rich-results (paste the home page URL)
- Share preview: paste the site link into WhatsApp — the new red/blue preview image should show.
- Search Console → Performance shows which searches bring visitors (allow 2–4 weeks).
