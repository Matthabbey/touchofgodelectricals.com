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

---

# AEO (Answer Engine Optimisation)

Goal: get the business named and quoted by Google AI Overviews, ChatGPT, Perplexity, Claude, Copilot and voice assistants.

## What is done on the website

| Item | Where |
| --- | --- |
| All FAQ answers are now in the page HTML (before, only the open one was), so AI crawlers can read every answer | `components/Faq.tsx` |
| 9 new answer-first FAQs: best electrician in Ajah/Lekki, solar/inverter cost, lithium vs tubular, battery draining fast, phone CCTV, commercial work, earthing, CAC registration, how to book | `lib/content.ts` |
| "At a glance" facts table on the About page (who, where, registration, services, contact) | `components/about/AboutFacts.tsx` |
| `llms.txt`: a plain-text summary of the business for AI assistants | `public/llms.txt` |
| AI crawlers explicitly allowed (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended, Bingbot…) | `app/robots.ts` |
| Extra structured data: FAQPage (15 Q&As), HowTo (the 4-step process), `knowsAbout` topics | `lib/schema.ts` |

## Off-site (this matters as much as the website)

1. **Same details everywhere.** AI tools trust a business more when the name, phone and address match across Google Business Profile, Facebook, Instagram, X and directories.
2. **Google Business Profile + reviews.** AI Overviews and ChatGPT pull heavily from Google/Bing business listings and review text. Ask clients to mention the service and area in their review ("solar installation in Lekki").
3. **Bing Places** (bingplaces.com): ChatGPT and Copilot search use Bing. Import from Google Business Profile.
4. **Mentions on other sites**: Nairaland threads, local directories, estate WhatsApp/Facebook groups, YouTube videos of jobs with descriptive titles.
5. **Keep adding Q&As** when customers ask something new: add it to `faqs` in `lib/content.ts`. Start each answer with a one-sentence direct answer.

## How to check

- Ask ChatGPT (with search), Perplexity and Google: "electrician in Ajah Lagos", "solar installer Lekki", "who installs CCTV in Ajah". Check monthly; it can take weeks to months.
- Open https://www.touchofgodelectricals.com/llms.txt and /robots.txt to confirm they are live.
