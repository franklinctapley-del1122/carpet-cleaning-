# Idaho Carpet Care — Research & Implementation Addendum
Updated: 2026-12-08
Status: Source-derived implementation requirements. This addendum extends docs/PROJECT-PLAN.md and does not replace the approved homepage structure.

## Source files reviewed
1. ChatGPT-Leads-Without-Google_Case-Study_Ehsan-Khan(10).pdf
2. _ChatGPT Local SEO Audit Workbook (2)(20261208-083233).xlsx
3. content-brief-blueprint-v2(10).pdf

## A. Strategy from the ChatGPT lead case study
The case study documents a website receiving quote requests despite weak Google visibility. The reported mechanisms were:
- Search discovery beyond Google, including Bing visibility used by ChatGPT search.
- Clear, directly quotable facts, especially real published prices and conditions.
- Dedicated landing pages matching distinct customer intents.
- Quote-request conversion paths and tracking of referral source and landing page.

Implementation for Idaho Carpet Care:
1. Treat qualified quote requests and calls as the business outcome, not rankings or traffic alone.
2. Keep one stable, crawlable page for each confirmed service and each genuinely distinct high-intent request.
3. Publish verified prices or explain the real factors that determine a quote. Do not invent rates.
4. State service scope, property type, process, availability, exclusions and booking conditions clearly when verified.
5. Track first-touch source, landing page, referral URL and form completion. Preserve utm_source=chatgpt.com where present; classify unknown sources honestly.
6. Monitor Bing as well as Google. ChatGPT referrals and crawler activity are separate measurements.
7. Test realistic customer prompts in fresh sessions and record discovery, recommendation and citation separately.
8. Do not interpret the case study's results as a guarantee or as proof of a published OpenAI ranking formula.

## B. Local SEO Audit Workbook — 110 checks / 11 audit areas
The workbook's scoring is an internal project-planning score, not an OpenAI ranking score. Its status weights are Done=100%, Partial=50%, In Progress=25%, Not Started=0%; N/A is excluded where appropriate.

### 1. ChatGPT Crawl Access (LS-001–LS-009)
- Allow OAI-SearchBot in robots.txt and ensure wildcard rules do not block it.
- Confirm hosting/CDN permits crawler traffic.
- Priority service/location URLs return HTTP 200 without login, CAPTCHA or JS challenges.
- Remove accidental noindex/X-Robots-Tag blocks.
- Verify canonical URLs.
- Monitor OAI-SearchBot access logs and retest after technical changes.

### 2. Search Discovery & Indexing (LS-010–LS-018)
- Verify Google Search Console and Bing Webmaster Tools.
- Validate and submit XML sitemap.
- Check priority URLs in Google and Bing.
- Configure IndexNow where supported.
- Link all core service pages internally; fix orphan pages.
- Review indexing and crawl errors monthly.

### 3. Business Entity & NAP (LS-019–LS-030)
- Maintain one canonical public business name, phone and website URL.
- Clarify legal name where relevant and accurate address/service-area status.
- Add working business email and consistent hours.
- Make emergency/after-hours claims only if true.
- Name owner/leadership only with permission and confirmation.
- Show licences, certifications and insurance only when verified.
- Ensure legal pages contain real contact information.

### 4. Local Business Profiles (LS-031–LS-040)
- Claim/verify Google Business Profile; select accurate primary and secondary categories.
- Keep service areas, services, descriptions, hours and holiday hours current.
- Use original photos of team, vehicles and completed work.
- Respond to reviews.
- Claim and maintain Bing Places.
- Link relevant third-party profiles to the correct canonical website.

### 5. Service & Location Relevance (LS-041–LS-053)
- Create dedicated service/location pages only for actual coverage and meaningful search intent.
- Make title, H1 and opening paragraph clearly state service and location.
- Define exact city/state/metro coverage and residential vs commercial availability.
- Explain emergency/same-day availability only if offered.
- Distinguish inspection, cleaning, stain treatment, odor treatment and remediation; do not imply unsupported services.
- Explain process step by step.
- Publish real prices or price factors when confirmed.
- Explain insurance assistance only if offered.
- Avoid duplicate doorway-style city pages; add local proof to every legitimate location page.

### 6. Citation-Ready Content (LS-054–LS-064)
- Add a visible business-facts block.
- Source important claims and link external review/credential records.
- State conditions for response-time claims.
- Keep updated dates and stable URLs.
- Put key facts in crawlable HTML text, not only images/video.
- Answer customer deal-breaker questions.
- Name authors/reviewers where suitable.
- Remove unsupported superlatives such as “best”, “#1” and “top-rated”.

### 7. Independent Verification & Trust (LS-065–LS-076)
- Maintain relevant authoritative business profiles and matching registration/licence/trade details.
- Identify testimonial source and permission basis.
- Match review ratings/counts to live external profiles.
- Use original project photos and verifiable local case studies.
- Publish warranty/guarantee terms only if offered.
- Name real team members only with permission.
- Fix broken trust links and pages.

### 8. Reviews & Local Proof (LS-077–LS-084)
- Establish a consistent, policy-compliant review request process.
- Build recent genuine reviews without review gating or suspicious bursts.
- Encourage customers to describe their actual service and location naturally; never script or incentivize false reviews.
- Respond factually to negative feedback.
- Organize real project portfolio by service area.
- Document legitimate local partnerships and references.

### 9. Structured Data (LS-085–LS-091)
- Implement LocalBusiness JSON-LD when business identity/location data is verified.
- Use a stable Organization @id.
- Ensure address/areaServed, telephone, hours and sameAs match visible facts.
- Markup must describe visible page content.
- Validate schema; never add fabricated ratings, credentials or addresses.

### 10. Technical & Content Quality (LS-092–LS-100)
- Test mobile usability and performance.
- Ensure HTTPS.
- Test all call/booking buttons and form delivery.
- Use unique accurate titles/descriptions.
- Fix broken links and redirect chains.
- Compress images and write descriptive alt text.
- Remove placeholder content, fake phone numbers and unsupported claims.

### 11. Monitoring & Prompt Testing (LS-101–LS-110)
- Track ChatGPT referral traffic and OAI-SearchBot separately.
- Use a fixed monthly prompt set.
- Record discovery, recommendation and citation separately, including cited URL and competitors.
- Record missing facts after each test.
- Retest after material changes.
- Review Google/Bing visibility and measure qualified leads/conversions from AI referrals.

## C. Content Brief Blueprint — mandatory production standard
No page brief should be written from intuition alone. For every core service page and supporting article:
1. Research the query network before drafting headings.
2. Identify primary keyword cluster (minimum 5 queries), secondary clusters (cost, comparison, how-to, location variants), PAA questions (minimum 8), and review 3–5 competitor pages.
3. Classify search intent and Core vs Outer topical-map role; set publication priority.
4. Derive every H2 from a query or observed user behaviour; order headings by dependency and avoid duplicate intent.
5. Specify the content format for every section: paragraph, list, numbered steps, table, comparison or definition.
6. Specify section-level word targets, not arbitrary total word count. Keep hero/intro concise (50–80 words max in the blueprint).
7. Map internal links with exact target URL, exact anchor text and exact placement. Include upward, lateral and relevant downward links.
8. Add at least one unique information-gain angle absent from top competitors.
9. Include at least 8 FAQs with direct-answer openings; specify appropriate schema (FAQPage/HowTo/Article/LocalBusiness only when eligible).
10. QA metadata, slug, H1, intent, headings, format, links, uniqueness, claims and schema before publishing.

## D. Homepage implementation brief — preserve approved 14-section plan
The approved homepage sequence in docs/PROJECT-PLAN.md remains authoritative. The full supplied van-wrap image is the requested brand asset and should appear in the header as supplied, with responsive sizing and no crop/replacement. Keep the 14 content purposes:
1. Homepage Hero
2. Awards / Recognition Introduction
3. Team / Why Choose Us
4. Services Grid — First Group
5. Services Grid — Additional Services
6. Neighborhood Favorite / Review Highlights
7. Social Media Strip
8. Awards & Customer Recommendations
9. Commercial Carpet Cleaning
10. Company Introduction / “Your Five-Star Clean Awaits”
11. Five-Star Results Gallery
12. Carpet Cleaning FAQs
13. Five-Star Transformations
14. Service Areas / Map

Implementation guardrails:
- Do not fabricate awards, star ratings, review counts, years in business, team/family identity, insurance, licence, guarantees, phone, email, hours, prices, address or service radius.
- Competitor screenshot claims are not Idaho Carpet Care facts.
- The current eight confirmed service pages remain root-level URLs as already planned.
- Forms must submit to a real configured destination before being described as live.
- Include the visible business-facts block, crawlable HTML text, conversion tracking and accurate LocalBusiness schema only after data is verified.
- The user-supplied full van-wrap image must be committed as a real binary asset before using its public path in the header. Do not create a placeholder file or broken image reference.

## E. Implementation order
1. Confirm business identity, service coverage, contact, hours, prices, booking destination and genuine proof.
2. Add the full van-wrap asset as a real image file and update responsive header.
3. Implement homepage sections against the 14-section plan and content brief rules.
4. Fix crawl/index controls, canonical metadata, sitemap and structured data.
5. Complete conversion and referral-source tracking.
6. Run the 110-point audit, mark each item with evidence/status, then test mobile, links, forms, schema, robots, sitemap and production deployment.
7. Start monthly Google/Bing and ChatGPT prompt/referral monitoring.

## F. Homepage copywriting implementation — 2026-12-08

The competitor's supplied Steamer Pros homepage text was treated as a structural and topic reference only. No competitor wording, San Jose/California location claims, review text, ratings, review totals, awards, years of experience, staff names, licence/insurance claims, guarantees, phone number, hours or service-area claims were transferred to Idaho Carpet Care.

Completed original copy updates in:
- `app/page.tsx`: homepage hero, trust/recognition, approach, service introductions, review/award disclaimers, commercial section, company introduction, gallery, FAQs, service-area explanation, estimate CTA and footer description.
- `lib/site.ts`: descriptions for all eight confirmed service cards.
- `app/layout.tsx`: homepage title and meta description focused on Idaho carpet and floor-care search intent.

Local SEO and content-brief application:
- Use Idaho carpet-cleaning and service-category language naturally in the title, H1, opening copy, service descriptions and FAQs.
- Ask for city and ZIP code to qualify coverage rather than claiming all-Idaho service.
- Make each service page the next click from the relevant card and dropdown.
- Answer practical decision questions (coverage, service scope, pet stains/odours, commercial properties, pricing factors, estimate process and drying time).
- Keep review, awards, team, credentials, hours, contact and map claims unpublished until verified.
- The estimate form remains a non-submitting preview until a real form destination is configured.
- The exact service-area city/ZIP list and genuine local proof are still required before city-specific copy can be written or published.

Deployment: commits are on `main`; Vercel deployment for the latest metadata commit was queued at the time of this update. Do not mark the copy as live until deployment succeeds and the production page is checked.

## G. Service-menu expansion based on competitor structure — 2026-12-08

Expanded `lib/site.ts` from 8 to 11 dedicated service categories so the Idaho Carpet Care navigation and generated service routes can cover the same breadth of search intents as the supplied competitor menu, using original Idaho-focused descriptions.

The 11 proposed categories are:
1. Residential Carpet Cleaning
2. Area Rug Cleaning
3. Pet Stain & Odor Removal
4. Carpet & Fiber Protector
5. Tile & Grout Cleaning
6. Natural Stone Cleaning
7. Grout Sealing
8. Upholstery Cleaning
9. Hardwood Floor Cleaning
10. Commercial Carpet Cleaning
11. Leather Cleaning

New dedicated routes are generated automatically from the shared service data for:
- `/natural-stone-cleaning/`
- `/grout-sealing/`
- `/leather-cleaning/`

The existing Carpet Protection route remains `/carpet-protection/` and its display title is now `Carpet & Fiber Protector` to align with the service intent while retaining the existing URL.

Important verification before launch: the competitor's menu is a content/IA reference, not proof that Idaho Carpet Care performs every listed service. The owner must confirm Natural Stone Cleaning, Grout Sealing, Leather Cleaning and Carpet/Fiber Protector availability, along with the other categories, before publishing them as active offerings. No competitor location, prices, awards, reviews or claims were copied.

## H. Homepage section 3 — Our Services — 2026-12-08

Replaced the former short Team / Why Choose Us block and split 8-card service grids with a single full-width, detailed **Our Services** section in the third homepage position, following the supplied Steamer Pros section as an information-architecture and depth reference.

Implementation in `app/page.tsx`:
- Original Idaho-focused H2 and three substantial explanatory paragraphs.
- Describes surface-specific care needs and practical estimate information (surface, size, condition, city/ZIP).
- Displays the uploaded Idaho Carpet Care van-wrap artwork as the section image.
- Adds estimate and service-area CTAs.
- Displays all 11 dedicated service cards in a 3-column desktop grid, each linked to its dedicated root-level service URL.
- Removes the previous duplicate split service grids to keep the homepage structure coherent.
- Updates the homepage services FAQ to match the 11-category menu.

No competitor wording, San Jose references, family-owned claim, years in business, neighbourhood claims, credentials, free-phone-estimate promise or other unverified business facts were reused. Owner confirmation is still required before claiming each service is currently available.

Commit: `1940f269f5778c993f6fccebf2e29a1b12bf2cf6` (section implementation); follow-up FAQ commit: `34df9ffbb9c1955f762948fe871249bcf30827da`.
