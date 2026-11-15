# 08 · On-page content audit (14 Nov 2026, revised)

Scope: every live page (home, About, Contact, Smile Gallery, Treatments index, 25 treatment pages) plus the shared copy that feeds metadata, JSON-LD and `llms.txt`. Rules followed: the keyword map in `01-keyword-research.md` / `keywords.csv`, the on-page formula and compliance rules in `06-content-plan.md`. **Only copy and structured data were changed. No class names, layout, components or styling were touched** (verified by diff; `tsc` and `next build` pass).

## Scorecard

Rubric (each 0–10, equally weighted): title and meta description · H1 and primary keyword · body depth and search intent · local signals (Wadgaon Sheri, neighbourhoods, hours, NAP) · compliance and E-E-A-T wording · internal links and schema.

| Page | Before | After | What still caps it below 10 |
| --- | --- | --- | --- |
| Home `/` | 5.5 | 9.0 | H1 is still the brand tagline (design-locked); no neighbourhood pages to link to yet |
| Treatment pages ×25 (avg.) | 7.0 | 9.2 | ~780 words vs 900–1,400 planned; no visible "Reviewed by Dr. Sneha Sardar" byline until she has reviewed the pages |
| About `/about-us` | 5.0 | 8.8 | Plan wants `/about-dr-sneha-sardar` + `/our-team` with specialist names and registration number |
| Contact `/contact-us` | 5.5 | 8.8 | No real clinic email yet |
| Treatments index | 6.0 | 8.8 | Thin intro copy (layout-locked) |
| Smile Gallery | 5.0 | 8.3 | Generic image captions; before/after consent must be on file |

## What was done

### Round 1
1. Rewrote titles, descriptions, H1 text and image alts on all pages around the keyword map (primary keyword first).
2. Removed ~120 absolute or promise-type claims ("painless", "100%", "lifetime", "zero pain", "98% success", "unmatched") to match the Dental Council of India code and Google health policy. Real patient reviews untouched.
3. Home page now targets "dentist / dental clinic in Wadgaon Sheri, Pune"; FAQ grew to 9 questions (costs, location and hours, how to choose a dentist).
4. Removed the duplicate `braces-and-aligners` page; the home "Clear Aligners" card now links to `/treatments/clear-aligners-in-pune`.
5. Corrected the FAQ hours text (it hid the 2:30–5:30 PM break).

### Round 2 (this revision)
1. **Cost now lives only in the FAQ section.** The cost paragraph under "What is {treatment}?" was removed from all 25 pages. Each page keeps a "What is the cost of … in Pune?" FAQ with the range and its factors (emergency care gained one). Titles and meta descriptions still say "cost" because they target cost searches, but no price appears in the overview.
2. **Replacement paragraph (no prices):** the equipment used for that treatment (digital X-rays, ultrasonic scaler, rotary endo motor and apex locator, dental microscope, diode laser, LED curing light, CAD/CAM and intraoral scanner, autoclave, etc.), the neighbourhoods served, 2–3 contextual links to related treatments and a "book a consultation" link to `/contact-us`.
3. **Extra FAQ per page:** "What happens at my first … visit?" (emergency also gets "What should I bring?"). Pages now have 6–7 FAQs and 710–840 words.
4. **FAQ schema:** `FAQPage` JSON-LD is on the home page (9 questions, generated from the same file as the visible accordion, `src/lib/home-faqs.ts`) and on every treatment page. Google requires structured data to match visible content, so FAQ markup is only used where FAQs are shown. About, Contact and Gallery now have `AboutPage` / `ContactPage` / `ImageGallery` + `BreadcrumbList` JSON-LD.
5. **Titles and descriptions use the full limits.** Descriptions are 151–160 characters, primary keyword first. Titles are keyword first, ending in the full brand: `{Keyword} | Dr. Sneha-The Dental Studio` (60–70 characters). Google may trim the tail of titles over about 60 characters, which only cuts the brand.
6. **Brand name:** "The Dental Studio" / "Dr. Sneha – The Dental Studio" / "Dr. Sneha The Dental Studio" were normalised to the exact GBP name **Dr. Sneha-The Dental Studio** in titles, alts, FAQs, schema and footer. The one patient review that says "The Dental Studio" is left verbatim, and `alternateNames` in schema still lists the short form on purpose.
7. **Facts confirmed by the clinic:** experience is "10+ years"; the website's phone numbers (+91 74981 60682, +91 97666 55007) are correct, so `04-citations-plan.md` was changed to match.
8. Freshness: treatment `updated` dates and the sitemap `lastmod` set to 14 Nov 2026.

### Round 3
1. **"What is {treatment}?" is now short:** exactly two paragraphs (about 100 words in total, was 330+). Paragraph 1 defines the treatment and names Wadgaon Sheri, Pune and the neighbourhoods served; paragraph 2 names the equipment Dr. Sneha uses, links to 2–3 related treatments and to /contact-us. The extra paragraph was removed rather than moved, so no new section or component was added and the design is unchanged.
2. **Routes renamed to the target keyword and location**, for example `/treatments/root-canal-treatment-in-wadgaon-sheri`, `/treatments/clear-aligners-in-pune`, `/treatments/tongue-tie-surgery-in-pune`. Sitemap, canonicals, JSON-LD, llms.txt, header, footer, home cards and all internal links follow automatically; the keyword, GBP-services and content-plan docs were updated to the new URLs. The old short URLs return 404 (the site is not live yet; if it goes live first, add 301 redirects).
3. Service pages are now about 635 words on average (the plan target is 900+); the trade-off for the shorter overview.

## Still needs the clinic or new pages

- **Cost ranges** (FAQ answers) should be confirmed by the clinic before launch. They are ranges with factors, not offers.
- **Before/after photos** need written patient consent on file.
- Visible "Reviewed by Dr. Sneha Sardar, BDS · last reviewed {date}" line, once she has reviewed each page.
- Registration number, visiting-specialist names, real clinic email.
- New pages from `06-content-plan.md`: four neighbourhood pages, `/about-dr-sneha-sardar`, `/our-team`, blog.
- After launch: validate volumes in Keyword Planner and review Search Console queries after six weeks.
