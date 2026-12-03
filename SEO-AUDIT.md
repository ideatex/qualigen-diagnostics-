# SEO and AI search audit: Qualigen Diagnostics website

**Date:** 2 December 2026 · **Scope:** every public page, including the 11 service pages and 9 blog articles, which are generated from data.

This report covers what was wrong, what was changed in the code, how it was checked, and what still needs the clinic's input. No ranking or AI-citation outcome is guaranteed. The changes remove technical barriers and make the site's facts easier for search engines and AI assistants to read and trust.

---

## 1. Summary

| Area | Before | After |
|---|---|---|
| Canonical URLs | 2 of 29 pages | All 29 indexable pages |
| Unique meta descriptions | Generic or missing on most pages; blog posts reused their short excerpt | Written for each page: 29 unique, 130–165 characters |
| Social preview tags | Inherited and wrong on inner pages (homepage title and logo everywhere) | Per-page Open Graph and Twitter tags with a 1200×630 preview image |
| Structured data | One `MedicalBusiness` block; FAQ on service pages only | Linked graph: clinic (`MedicalClinic` + `DiagnosticLab`), physician, website, breadcrumbs (28 pages), `MedicalWebPage` and test entities (11), `BlogPosting` (9), `FAQPage` (12), service `ItemList` |
| Sitemap | Static list; every URL dated "now" on each request; admin-published posts missing | Truthful `lastmod`, image entries, admin-published posts included, refreshed hourly |
| Images | 5.7 MB of uncompressed files (up to 875 KB each), names like `Hormone Essay.jpg.jpg` | 2.1 MB in total, descriptive file names, permanent redirects from the old URLs, browser caching |
| Admin area | Indexable (only blocked in robots.txt) | `noindex` on all admin pages, including login |
| Blog articles | One block of plain text with no subheadings or links | Question-style H2s, lists, links to service pages, a "related tests" box, publication dates |
| AI crawlers | Nothing specific | `/llms.txt` summary generated from site data; robots.txt allows AI search crawlers |

---

## 2. Issues found

Severity: **High** means it actively hurt indexing or trust. **Medium** means a missed opportunity or a weak signal. **Low** is polish.

### Technical SEO
| # | Issue | Severity | Status |
|---|---|---|---|
| T1 | Most pages had no canonical URL. `/book-appointment?service=…` links could be indexed as duplicates. | High | Fixed |
| T2 | Inner pages' Open Graph tags fell back to the homepage title and description, so shared links all looked the same. | Medium | Fixed |
| T3 | The sitemap reported every URL as modified "now" on every request, which search engines learn to ignore. Posts published from the admin were never listed. | Medium | Fixed |
| T4 | Admin pages could be indexed if linked from anywhere; robots.txt only blocks crawling, not indexing. | Medium | Fixed (`noindex`) |
| T5 | Images were served at full size (the site has Next.js image optimisation turned off), including 2371 px award photos and a 5000×5000 partner logo. This made pages heavy on mobile. | High | Fixed (pre-compressed) |
| T6 | Image file names were not descriptive and contained spaces and double extensions (`Hormone Essay.jpg.jpg`). | Low | Fixed, with 301/308 redirects |
| T7 | The next-auth session provider wrapped the whole public site. Every page view loaded extra JavaScript and made a `/api/auth/session` request. | Medium | Fixed (admin only) |
| T8 | `netlify.toml` pins Node 18, but Next.js 16 requires Node 20 or newer, so a Netlify build would fail. | High (if deploying on Netlify) | Fixed (Node 20) |
| T9 | Heading levels skipped (H2 → H4) on the About page. | Low | Fixed |
| T10 | The `X-Powered-By: Next.js` header was sent. | Low | Removed |

### On-page
| # | Issue | Severity | Status |
|---|---|---|---|
| O1 | The homepage H1 had no location ("Advanced Diagnostic & Imaging Center"). Inner H1s were generic ("Our Services", "About Us", "Contact Us"). | Medium | Fixed |
| O2 | Service-page titles said "in Chennai" without the neighbourhood, and descriptions reused the one-line card text. | Medium | Fixed |
| O3 | Blog title tags ran up to 80 characters, and descriptions were 84–100 characters. | Low | Fixed |
| O4 | The homepage title claimed "Best Diagnostic Centre", an unverifiable superlative that medical-content guidelines discourage. | Medium | Removed |
| O5 | Images had vague alt text ("Lab Equipment", "Heart Care Room"), and blog covers had none. | Low | Fixed |
| O6 | Blog articles had almost no internal links to the matching service pages. | Medium | Fixed |

### AI search (AEO/GEO)
| # | Issue | Severity | Status |
|---|---|---|---|
| A1 | Service pages opened with marketing copy rather than a direct answer to "What is a [test]?" | Medium | Fixed: an "at a glance" block with a definition, other names, duration, report time and location |
| A2 | Common names patients search for (USG, sonography, EKG, echocardiogram, spirometry, thyroid profile, culture and sensitivity) did not appear. | Medium | Fixed |
| A3 | Service pages had only 1–2 FAQs. | Medium | Expanded to 3–6 factual FAQs each, marked up as `FAQPage` |
| A4 | There was no machine-readable link between the clinic, its doctor, its services and its articles. | Medium | Fixed with a linked JSON-LD graph |

### Local SEO
| # | Issue | Severity | Status |
|---|---|---|---|
| L1 | The address omitted "Chennai" and "OMR", and structured data set the locality to "Thoraipakkam". | High | Fixed. The address is now one value used everywhere. |
| L2 | No page said where home collection is available. | Medium | Fixed: the homepage "Visit us" section and the Services page list areas within about 10 km |
| L3 | The Contact page lists Sunday hours (8 AM–2 PM), but the rest of the site and the structured data say Monday–Saturday. | **High** | **Needs the clinic's decision**, see §6 |
| L4 | The structured-data coordinates (12.9336, 80.2276) are about 1 km from the Google Maps embed (12.9238, 80.2331). | Medium | **Needs checking**, see §6 |
| L5 | "Get directions" searched Google Maps by name instead of opening the clinic's listing. | Low | Fixed: links to the listing (CID from the map embed) |

### Content accuracy
| # | Issue | Status |
|---|---|---|
| C1 | Ultrasound preparation conflicted: the service page said fast 4–6 hours and also "drink plenty of water"; the blog said 6–8 hours. | Fixed: 6–8 hours for abdominal scans, full bladder only for pelvic and early-pregnancy scans |
| C2 | The FAQ said X-ray reports are "immediate"; the X-ray page says 15–30 minutes. | Fixed to match |
| C3 | The bone-density article implied the clinic does bone-density scans; no such service is listed. | Reworded: it names DEXA as the standard test and asks readers to call |
| C4 | The preventive-checkup article promised "health packages tailored for different age groups", but no packages exist on the site. | Reworded; packages are recommended in §6 |
| C5 | The ECG page said it "diagnoses heart attacks early". | Changed to "helps detect signs of a heart attack", with emergency advice in the FAQ |
| C6 | No PCPNDT statement on the ultrasound page. | Added an FAQ stating sex determination is prohibited by law |
| C7 | Unused placeholder doctor profiles (stock photos, invented names) were in the data file. | Removed |

---

## 3. Changes implemented

### Shared foundations (new files)
- `lib/seo.ts`: `pageMetadata()` sets the title, description, canonical, Open Graph and Twitter tags on every page; `withBrand()` keeps titles under about 65 characters; `absoluteUrl()` and `isoDate()` are small helpers.
- `lib/schema.ts`: JSON-LD builders for the clinic, physician, website, breadcrumbs, FAQ, service page, service list and blog article. Every entity has a stable `@id` so they reference each other.
- `components/JsonLd.tsx`: a safe JSON-LD renderer that escapes `<`.
- `components/ArticleBody.tsx`: renders article text with `##` headings, lists, bold and links. Raw HTML is never rendered.
- `app/llms.txt/route.ts`: a plain-text summary of the clinic, services, FAQs and guides for AI assistants, built from the same data as the pages.
- `app/admin/layout.tsx`: `noindex` for the admin area; the session provider now lives here.

### Data (`lib/data.ts`)
- **Clinic details:** one full address (with Chennai, OMR and PIN), address parts, coordinates, Google Maps listing URL, structured opening hours and parent company (Kinam Medical Care Pvt. Ltd., as shown on the About page).
- **New lists:** `LEAD_DOCTOR` and `AREAS_SERVED`.
- **Each service:** `alternateNames`, an answer-first `summary`, typical `duration`, a unique `metaDescription`, and 1–4 extra FAQs. Ultrasound preparation was corrected.
- **General FAQs:** questions on location, opening hours and report delivery were added; report times were made consistent.
- **Each blog post:** `datePublished`, `metaDescription`, `relatedServices`, question-style subheadings and contextual links.

### Pages
| Page | Changes |
|---|---|
| Home | New title and description; H1 now includes "in Thoraipakkam, Chennai"; new "Visit us" section with address, hours, phone, home-collection areas and directions |
| Services | Location-specific title, H1 and intro; service `ItemList` schema; home-collection areas named |
| Service pages (11) | Title "[Test] in Thoraipakkam, Chennai"; unique descriptions; "at a glance" answer block; "How to prepare" heading; preparation caveat; `MedicalWebPage` + `ImagingTest`/`BloodTest`/`MedicalTest`/`PathologyTest` schema; expanded FAQ schema; image used for social previews |
| Blog articles (9) | Structured headings and lists, links to service pages, a "Related tests" box, `BlogPosting` schema with dates, a `<time datetime>` element, the full title in breadcrumbs, cover alt text, and a clearer medical disclaimer |
| About | H1 "About Qualigen Diagnostics", descriptive intro, better alt text, fixed heading order, `#dr-dinakaran` anchor for the physician entity |
| Contact | H1 "Contact Qualigen Diagnostics", `FAQPage` schema, directions open the Maps listing |
| Book, Reports, Blog list, Privacy, Terms | Unique titles, descriptions and canonicals |
| Admin "New post" | A hint on how to write subheadings, bullets and links so new posts get the same structure |

### Technical
- **Sitemap** (`app/sitemap.ts`): truthful `lastmod` values, image entries, posts published in the admin included, regenerated hourly.
- **robots.txt:** comment documents that AI crawlers are allowed; admin and API stay blocked.
- **`next.config.ts`:** permanent redirects for the 18 renamed image URLs, a 7-day cache header on `/images/*`, the `X-Powered-By` header removed, and the unused `randomuser.me` image host removed.
- **Root layout:** default Open Graph and Twitter images, `max-image-preview:large`, Search Console and Bing verification read from the `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` environment variables, and phone-number auto-detection turned off.
- **Images:** compressed to a maximum of 1000–1400 px with mozjpeg. Originals are kept in `F:\Qualigen\image-originals`.
- **`netlify.toml`:** Node 20.

---

## 4. Target keywords per page

No paid keyword-volume tool was used, so there are no search-volume figures. Keywords were chosen from the services the clinic offers, the alternative names patients use, and common query patterns: "[test] near me", "[test] in [area]", "[test] cost" and "how to prepare for [test]".

| Page | Primary | Secondary / long-tail |
|---|---|---|
| Home | diagnostic centre Thoraipakkam | diagnostic centre OMR Chennai, scan centre near Perungudi / Sholinganallur, home blood collection Thoraipakkam |
| Ultrasound | ultrasound scan Thoraipakkam | USG scan OMR, pregnancy scan Chennai, can I eat before abdominal ultrasound |
| Doppler | Doppler scan Chennai | colour Doppler, DVT scan, carotid Doppler |
| Digital X-ray | X-ray centre Thoraipakkam | digital X-ray OMR, chest X-ray near me |
| ECHO | 2D echo test Chennai | echocardiogram, ECG vs ECHO difference |
| ECG | ECG test Thoraipakkam | EKG near me, can ECG detect heart attack |
| PFT | PFT test Chennai | spirometry, lung function test, stop inhaler before PFT |
| Biochemistry | blood test Thoraipakkam | lipid profile, LFT, KFT, which blood tests need fasting |
| Hormone assay | thyroid test Thoraipakkam | T3 T4 TSH test, fasting for thyroid test |
| Microbiology | urine culture test Chennai | culture and sensitivity test |
| Pathology | biopsy test Chennai | FNAC, Pap smear, histopathology report time |
| Diabetology | diabetes doctor Thoraipakkam | diabetologist OMR, HbA1c test |

---

## 5. Validation

The checks were run against a local production build (`next build` + `node server.js`).

- **Build, type check and lint:** all pass.
- **Automated SEO crawl of all 29 sitemap URLs:**
  - Every URL returns 200 with exactly one H1 and no skipped heading levels.
  - Titles and descriptions are unique and within length limits.
  - Canonical and `og:url` match the page URL; Twitter cards are present.
  - Every JSON-LD block parses, with the types expected for each page.
  - All 36 internal link targets and 26 images return 200, and every sitemap image resolves.
  - The old image URLs redirect (308) to the new files.
  - robots.txt and `/llms.txt` are served correctly; `/admin/login` is `noindex`; unknown URLs return 404 with `noindex`.
  - Result: **0 problems**.
- **Mobile lab test:** a 390 px phone with 4× CPU slowdown and slow 4G (150 ms, 1.6 Mbps):

  | Page | LCP | CLS | Page weight |
  |---|---|---|---|
  | Home | 2.7 s | 0 | 570 KB |
  | Services | 2.4 s | 0 | 811 KB |
  | Ultrasound | 1.9 s | 0 | 552 KB |
  | About | 1.9 s | 0 | 617 KB |
  | Thyroid article | 2.0 s | 0 | 501 KB |
  | Contact | 2.2 s | 0 | 431 KB |

  No page scrolls sideways at 375, 768 or 1280 px. These are lab figures; real-user Core Web Vitals will show in Search Console about 28 days after launch.
- **Regression:** the previous browser suite still passes: forms, booking, admin redirect and login error, mobile menu, filters, 404s and accessibility checks.

### Still to validate after deployment
These need the live domain:
1. Run the homepage, a service page and a blog post through Google's [Rich Results Test](https://search.google.com/test/rich-results) and the [Schema Markup Validator](https://validator.schema.org/).
2. Run [PageSpeed Insights](https://pagespeed.web.dev/) on the live domain.
3. In Search Console, submit `https://qualigendiagnostics.in/sitemap.xml` and inspect a few URLs.

---

## 6. Remaining recommendations

### Needs a decision or facts from the clinic
1. **Sunday hours (most urgent for local SEO).** The Contact page says Sunday 8 AM–2 PM; everywhere else says closed. Confirm the real hours, then update `SITE_CONFIG.openingHours` in `lib/data.ts` and the Google Business Profile so they match. Mismatched hours are a common reason Google shows "hours may differ".
2. **Map pin.** Confirm which coordinates match the entrance (structured data 12.9336, 80.2276 or the Maps embed 12.9238, 80.2331) and update `SITE_CONFIG.geo`.
3. **Address text.** Make the Google Business Profile, Justdial, Practo, Sulekha and other listings use exactly the address in `SITE_CONFIG.address`, with the same phone numbers and hours.
4. **Facebook page.** The Facebook URL in the footer is marked as a placeholder in the code. Confirm it or remove it. It was left out of structured data; add it to the clinic's `sameAs` once confirmed. The Instagram and X accounts are Dr. Dinakaran's own, so they are linked to him rather than to the clinic.
5. **Claims to verify:**
   - "15+ Expert Doctors", "10,000+ patients" and "15+ years".
   - "Immediate Cardiologist Review" on ECG.
   - "Exercise Stress Test" and "DLCO" listed under PFT; a stress test is usually a cardiac test (TMT).
   - "Continuous Glucose Monitoring" under diabetology.
   - The "Anna Nagar" testimonial; the clinic is in Thoraipakkam.

   Remove anything that can't be supported. Medical sites are judged strictly on accuracy.
6. **Medical review.** Ideally, have Dr. Dinakaran (or the radiologist or pathologist) review each article and service page. Then add "Medically reviewed by [name], [qualification], [date]" and a `reviewedBy` / `lastReviewed` property. This is the strongest trust signal for health content, but it must reflect a real review, so it was not added automatically.
7. **Accreditation.** If the lab holds NABL accreditation or any ISO certification, state it with the certificate number on the About and laboratory pages. It is a strong trust signal; it was not mentioned because it could not be verified.

### Content opportunities
In priority order:
1. **Health checkup packages page.** This is the biggest gap for "health checkup Chennai" and "full body checkup" searches. Give each package its test list, preparation, report time and price.
2. **Prices.** "[test] cost / price" is a very common query. Publish prices or price ranges per test if the clinic is comfortable doing so.
3. **Test-level pages** for high-demand tests now grouped under a category, for example "Thyroid profile test", "HbA1c test", "Lipid profile", "CBC", "Pregnancy (NT / anomaly) scan" and "Urine culture". Create one only where there is genuinely distinct content, not thin copies.
4. **Team page** with real photos, qualifications and registration numbers of the doctors and radiologists.
5. **Real clinic photos** of the reception, scan rooms and lab to replace stock images. These help both trust and Google Business Profile.
6. **Tamil versions** of the key pages, if patients search in Tamil; use `hreflang` if added.

### Off-site and ongoing
1. **Google Business Profile:**
   - Primary category "Diagnostic center"; secondary categories "Medical laboratory", "Radiologist" (if applicable) and "Blood testing service".
   - Add the services list, hours, photos and the booking link (`/book-appointment`).
   - Post monthly, and ask satisfied patients for reviews and reply to them.
2. **Citations:** list the clinic consistently on Practo, Justdial, Sulekha, Lybrate and Google Maps, using the exact name, address and phone.
3. **Search Console and Bing Webmaster Tools:** verify the site through the environment variables and submit the sitemap. Then check the "Pages" and "Core Web Vitals" reports monthly.
4. **Blog cadence:** one useful article a month answering a real patient question, such as "NT scan: when and why" or "Fasting before a blood test: what is allowed". Each should link to the related service page.
5. **Image optimisation:** if the host supports it, turn Next.js image optimisation back on (`images.unoptimized: false`) to serve WebP/AVIF at the right size for each device. It was left off because the current hosting choice may depend on it.

---

### Files changed
- **Created:** `lib/seo.ts`, `lib/schema.ts`, `components/ArticleBody.tsx`, `app/llms.txt/route.ts`, `app/admin/layout.tsx` and `SEO-AUDIT.md`.
- **Rewritten:** `components/JsonLd.tsx`, `app/sitemap.ts`, `app/robots.ts` and `next.config.ts`.
- **Updated:**
  - `lib/data.ts` and `app/layout.tsx`.
  - Every public page under `app/`.
  - `components/PageHero.tsx` and `components/HeroSection.tsx`.
  - The admin new-post page and `netlify.toml`.
- **Images:** renamed and compressed into `public/images/` (originals in `F:\Qualigen\image-originals`).
