# Carpet Cleaning Website — Project Plan

**Project status:** Planning  
**Repository:** https://github.com/franklinctapley-del1122/carpet-cleaning-  
**Competitor reference:** https://steamerpros.com/  
**Target market:** Idaho, USA (50 selected locations; see Section 15)

## 1. Project goal

Build an SEO-focused carpet-cleaning website with a conversion-focused homepage, reusable city landing-page template, service information, trust elements, and clear calls to action for calls, bookings, and free estimates.

The competitor is a structural/design reference only. Do not copy its text, branding, images, reviews, awards, or claims. Our site must use original content and verified business information.

## 2. Homepage

**URL:** `/`

The homepage screenshots supplied by the user show the following content flow. This is the homepage-specific reference structure; do not confuse it with the city-page template.

### Homepage content sections

1. **Homepage Hero** — Main carpet-cleaning headline, background/brand imagery, short service introduction, phone/call CTA and estimate/booking CTA.
2. **Awards / Recognition Introduction** — Carpet-cleaning introduction with award or recognition visuals.
3. **Team / Why Choose Us** — Team/family image and benefit points explaining the company's service approach.
4. **Services Grid — First Group** — Service tiles including carpet cleaning, commercial carpet cleaning, pet stain & odor removal, area rug cleaning, upholstery cleaning, leather cleaning, fiber protector, and tile & grout cleaning.
5. **Services Grid — Additional Services** — Remaining service tiles shown in the continuation of the services grid.
6. **Neighborhood Favorite / Review Highlights** — Local recognition and review/testimonial highlights.
7. **Social Media Strip** — Follow-the-team prompt and social profile links.
8. **Awards & Customer Recommendations** — Nextdoor awards, neighborhood recognition and recommendation/testimonial content.
9. **Commercial Carpet Cleaning** — Dedicated commercial carpet-cleaning content and supporting image.
10. **Company Introduction / “Your Five-Star Clean Awaits”** — Company story/approach, service experience and supporting business image.
11. **Five-Star Results Gallery** — Cleaning project/result photos with a link to more results and/or videos.
12. **Carpet Cleaning FAQs** — Common customer questions and answers.
13. **Five-Star Transformations** — Before-and-after/result showcase gallery.
14. **Service Areas / Map** — Service-area introduction with map and nearby location context.

### Shared homepage components

**Header / Navigation**
- Logo and brand identity
- Home
- Services (dropdown)
- Areas We Serve (dropdown)
- About Us
- Contact Us
- Phone number / Call or Text
- Book Now
- Free Estimate

**Footer**
- Business logo
- Contact details and phone/email
- Business hours
- Social media links
- Quick links

**Homepage count:** 14 content sections + Header + Footer. Some adjacent sections may be combined visually during design, but retain their content purpose. This count is based on the homepage screenshots supplied; the exact final visual grouping can be settled during implementation.

## 3. City-page URL pattern

Use the competitor's general city URL convention:

`/carpet-cleaning-{city}-{state-code}/`

Examples for format illustration only:
- `/carpet-cleaning-los-gatos-ca/`
- `/carpet-cleaning-sunnyvale-ca/`
- `/carpet-cleaning-cupertino-ca/`

**These example cities and the CA state code are not confirmed target locations.** Final URLs use the confirmed Idaho target locations listed in Section 15.

## 4. Standard city-page structure

Each city page will use one reusable template with the following 11 content sections:

| # | Section | Required content |
|---|---|---|
| 1 | Hero Section | City-specific heading, background image, concise description, phone number, Book Now and Free Estimate buttons |
| 2 | Trust Section | Genuine reviews, experience, licensed/insured details where verified, and service guarantee where actually offered |
| 3 | Business Introduction | Company introduction, image, and customer benefits |
| 4 | Commercial Carpet Cleaning | Commercial spaces, business needs, and relevant service details |
| 5 | Services Grid | Residential, Commercial, Pet Stain Removal, Area Rug, Upholstery, Leather, Fiber Protector, Tile & Grout |
| 6 | Customer Reviews & Ratings | Genuine customer testimonials, star ratings, and CTA |
| 7 | Nextdoor Awards & Recommendations | Only verified awards and authentic recommendations; omit if not applicable |
| 8 | About Us | Company background and introduction |
| 9 | Before & After Results | Genuine/authorized carpet, upholstery, and floor-cleaning results |
| 10 | Carpet Cleaning FAQs | Useful questions and accurate answers |
| 11 | Service Areas & Map | Nearby locations actually served and an accurate map |

### Shared city-page components

**Header**
- Logo
- Home
- Services
- Areas We Serve
- About Us
- Contact Us
- Phone number
- Book Now
- Free Estimate

**Footer**
- Business contact details
- Phone and email
- Business hours
- Social links
- Quick navigation links

**City page count:** 11 content sections + Header + Footer = 13 components.

Note: Booking and Free Estimate buttons are part of the header and hero, not separate content sections. Repeated reviews, awards, results, and FAQ references in the notes are consolidated into one section each.

## 5. SEO requirements

Every published homepage, service page, and city page should have:
- Unique SEO title and meta description.
- Clear heading hierarchy and one primary H1.
- Original, useful content aligned with search intent.
- Accurate descriptions of services and locations actually served.
- Relevant images with descriptive alt text.
- Contextual internal links.
- Correct canonical URL.
- Inclusion in XML sitemap only when ready to be indexed.
- Appropriate structured data where eligible and factually supported.

Avoid:
- Copying competitor content.
- Merely swapping city names in identical paragraphs.
- Fake reviews, ratings, awards, licenses, guarantees, or business claims.
- Thin or doorway-style city pages created only to target keywords.
- Listing cities that the business does not genuinely serve.

## 6. Initial website architecture

Planned page groups:
- Homepage
- Main service pages (final service list to be confirmed)
- Individual city landing pages
- About Us
- Contact Us
- Reviews (if genuine review content is available)
- Service Areas
- Booking / Estimate page or flow
- FAQ content

Final page inventory and internal-linking plan depend on the confirmed business services and target locations.

## 7. Technical and implementation requirements

1. Build reusable components and a reusable city-page template.
2. Keep header and footer consistent across the site.
3. Use readable, stable, SEO-friendly URLs.
4. Make pages responsive on mobile, tablet, and desktop.
5. Optimize image formats, dimensions, and loading.
6. Maintain accessible navigation, forms, and controls.
7. Add appropriate structured data only for verified facts.
8. Create and validate XML sitemap and robots.txt.
9. Configure HTTPS and canonical URLs.
10. Add contextual internal links and breadcrumbs where useful.
11. Test links, forms, phone links, metadata, and page rendering before deployment.
12. Check indexability and Search Console after launch.

## 8. Information still required

Before implementation, collect and confirm:
- Final domain name.
- Confirm exact business service coverage across the 50 Idaho target locations and preferred service radius.
- Business name and branding.
- Business phone number, email, and address/service-area details.
- Confirmed services offered in each location.
- Verified credentials, insurance, licenses, and guarantees (if applicable).
- Genuine review sources and permission to display testimonials.
- Real before/after photos or authorized image assets.
- Booking and estimate process.
- Business hours and social profile URLs.

## 9. Current status

### Planning decisions recorded
- Competitor reviewed as a reference, not as a content source to copy.
- Homepage screenshot-based content structure recorded separately.
- City URL convention recorded.
- City-page template consolidated to 11 content sections.
- Header and footer requirements recorded.
- SEO quality and authenticity rules recorded.

### Not yet started
- Confirmed target state: Idaho, USA; 50 target locations recorded in Section 15.
- Final URL inventory.
- Initial Next.js foundation and conversion-focused homepage scaffold created in the repository.
- Final homepage content and real business integrations still pending.
- Service-page implementation.
- City-page implementation.
- Sitemap and robots.txt generation.
- Deployment and indexing checks.

## 10. Project guardrails

- Do not create/publish city pages until the city-specific keyword research, business coverage, and unique content requirements are confirmed.
- Do not publish unverified business details or fabricated trust signals.
- Treat this document as the current project baseline.
- Discuss material changes to the approved structure before implementation.
- Update this plan as project decisions are confirmed.


## 11. Additional competitor screenshot notes (new reference batch)

These items are additional design/layout observations from the latest Steamer Pros reference screenshots and linked examples. They extend the homepage/header/footer notes above; they do not replace the existing 14-section homepage plan or 11-section city-page template.

### Top utility bar and header
- Add a slim top bar for social media links, review-platform links, business hours, and an announcement/message strip.
- Main navigation: Logo, Home, Services, Areas We Serve, About Us, Contact Us.
- Prominent conversion actions: Book Now and Free Estimate.
- Keep the top utility bar and primary navigation visually distinct and responsive.

### Hero and trust presentation
- Hero should combine a strong headline, concise service introduction, relevant brand/service imagery, and clear CTA actions.
- Award/recognition imagery may appear only when the business has a genuine, verifiable award and permission to display it.
- Trust points may include review volume, years of experience, licensed/insured status, and family-owned positioning only after the business owner verifies each claim.
- The figures/claims shown in competitor references (including “700+ reviews” and “18+ years experience”) are competitor examples, not facts about our business. Do not reuse them as our claims.

### Services cards
Use visual service cards for the confirmed services. The screenshot notes identify these categories:
- Residential Carpet Cleaning
- Commercial Carpet Cleaning
- Upholstery Cleaning
- Leather Cleaning
- Area Rug Cleaning
- Pet Stain Removal
- Fiber Protector
- Tile & Grout Cleaning

Confirm that each service is actually offered before publishing its card or creating a dedicated page.

### About, reviews, and recognition
- About section can include an original company introduction, genuine team/family photo, and accurate local-service information.
- Reviews section can link to genuine review profiles and show authentic testimonials with appropriate permission.
- Nextdoor awards and other recognition may be displayed only if earned by this business and verifiable. Competitor awards must never be copied or implied.
- Do not invent review counts, star ratings, years in business, licensing, insurance, family ownership, or customer testimonials.

### Results gallery, FAQs, service-area map, and footer
- Results gallery: use genuine, authorized before/after images; label results accurately and avoid implying guaranteed outcomes.
- FAQ topics suggested by the reference include product safety, licensing/insurance, pricing, drying time, and other services. Answers must reflect the actual business policies and services.
- Service-area section: show only confirmed locations served; use an accurate map and link to the relevant Areas We Serve page.
- Footer: business phone number, email, working hours, social links, quick links, review links where appropriate, Privacy Policy, and sitemap link.

### Reference links supplied with this batch
- Red Carpet residential carpet-cleaning page (Manassas, VA): https://images.openai.com/static-rsc-4/PYqVFKz140IrojwLGK_dkSUfTcQBVaVnDFK4oUG4VyS9FAlGBjuQtAM88-3DMsWPggQ80E7oiqQXsQdpLRlqbURoq7Xr0YVBfRnwPaZPKf3rmP1-QWqdWQ_TQew-wwR8Yz2vtsszi1Pu-iaIhVTw_iCCFlTKtyP6AZSRGzdqmlg?purpose=inline
- Grace Services product page (visual reference only): https://images.openai.com/static-rsc-4/IYCZ9T3eufNJF_Uy9r-ASLNkYZR0kn5Ykx0xDCxyp_RT7P_D3FNcwbQUV1thqEMFzK5-XMTSb_guMVNzKyE4FaQnw0tOC1a30xo1hTE5iLVyJmV9MYMD0SpS38eLgcHpWupHQtFXoFbVGgSEVmnmCHzmlLdja6psCBNn9SNF2mk?purpose=inline
- Cleaning business website features article: https://images.openai.com/static-rsc-4/4t3I4gpGoDybYzcFWfEdpx5cULqFK3z-npYD2TdhIKwhlBbY8PSm8EaPE9pQFKLDbtEQS660EOJJUabErlo4XMmvl_Azy2843K-84Jx6WojPdgrX82inKqIdngNp6y0zL-ASFJK-VLUPQ4XsnygN7Wi4MoOnNhSWQ9iCDKx-UmI?purpose=inline
- SeaStar Cleaning website design analysis: https://images.openai.com/static-rsc-4/kK41J1vyiD_ZeY-BU_YPZb3IwZaByYuJ3MvjShkmamUiMrtOs2QUY6ig66P0SzDY1BbsPfrDDJ0PTRwAXpexjtgNiLR9tA--9q_3LOumRSNZcT8Rk6CV9PGCO-NoeGBGJ3UEJvIq5GZCVEdNxUZsZQngaWgpxojhgDn0SrFM3cw?purpose=inline
- Cleaning service landing-page design (Dribbble): https://images.openai.com/static-rsc-4/l-VYSZDSM71Fa-dyysSqrGMe12t1HexTwRN2cn173JqY_Xe50WjDVkO1ztD2nyLf7E-fVntbfbTktjPKsjpvpbygaSKuNgYmsA3QnDmYn7bjabVXMHShi8Na1smf25OMhy9J9ynyuzaqbZjxfEgd5ovP_9yeL8X8GzCepUXJvv0?purpose=inline

## 12. Latest planning status
- Additional top-bar, navigation, hero, trust, service-card, about, reviews/awards, gallery, FAQ, service-area map, and footer references recorded.
- Competitor trust metrics and credentials are explicitly marked as examples only, not claims for our business.
- Location-specific page implementation may begin after local keyword validation, business coverage confirmation, and unique content planning for each target location.

## 13. Steamer Pros homepage content reference (user-confirmed)

**Important classification:** The full Steamer Pros content pasted by the user for the San Jose page is being saved as a reference for the competitor's **homepage**, as explicitly clarified by the user. Do not classify this supplied material as a city-page reference. The existing city-page template in Section 4 remains separate and unchanged.

Reference source: https://steamerpros.com/

### Homepage content and section observations from the supplied page text

- **Announcement / top strip:** Nextdoor profile/recognition link, booking prompt/tagline, review-count link, opening-hours message, logo and main navigation.
- **Header navigation and conversion:** Home, Services, Areas We Serve, About Us, Contact Us; phone/call-or-text; Book Now and Free Estimate actions.
- **Hero:** Main headline built around carpet cleaning and a large review-count trust claim; city/service intro copy; phone, booking and estimate CTAs; commercial-cleaning link and guarantee badge. Use this as a layout/content pattern only, not as copy.
- **Intro / trust-benefits section:** Carpet-cleaning value proposition followed by check-mark benefit list: review reputation, limited daily bookings, service guarantee, family-owned positioning, experience, workmanship/equipment, credentials/insurance, cleaning-solution positioning, and community support. Every claim must be independently verified before any use on our site.
- **Community / recognition feature:** Nextdoor profile/banner and community-giving or sponsorship callout.
- **Services introduction:** Company introduction followed by service cards/categories for residential and commercial carpet cleaning, pet stain/odor removal, area rugs, upholstery, leather, fiber protection, tile/grout, natural stone, grout sealing, and hardwood floor cleaning. Only include services the actual business offers.
- **Reviews / neighborhood reputation:** Review section with platform/source labels, reviewer names, dates, ratings and excerpts, plus a More Reviews link. Our site must use genuine reviews and accurate platform attribution; never reuse competitor reviews.
- **Nextdoor recognition:** Neighborhood Favorite badges, past-year favorite badges, recommendation-count statement and link to the Nextdoor business profile. Display only our own earned and verifiable recognition.
- **Commercial service section:** Commercial carpet-cleaning heading and explanatory copy, list of commercial property types (offices, entertainment venues, schools, churches, hotels, retail, restaurants, medical offices, convention centers, senior living and daycare), service-area mentions, image and CTA. Adapt only to actual commercial capabilities and target market.
- **Company / owner introduction:** Personal company introduction, scope of floor/fabric services, owner sign-off and link to results. Use our own authentic story, names and service scope.
- **Results and video galleries:** Results imagery, separate result categories (e.g. leather upholstery and upholstery), gallery CTA and video CTA. Use only original or authorized images/videos.
- **FAQs:** Questions shown cover cleaning-product safety, licensing/insurance, pricing, drying time and other available services. Answers must match our real products, credentials, pricing approach and policies.
- **Transformations gallery:** Additional before/after or completed-job photo gallery, More Results and Watch Videos links.
- **Service-area map:** Carpet-cleaner-near-you section, service-area link and embedded map. Map only places genuinely served.
- **Footer:** Logo, phone, email, hours, social/Nextdoor links, quick links, review/results/contact/booking links, copyright, Privacy Policy and XML sitemap link.

### Homepage reference guardrails
- This newly supplied long-form competitor content belongs to the **homepage reference**, not the city-page template.
- Preserve the distinction between the homepage plan (Sections 2, 11 and this section) and city-page plan (Section 4).
- Do not copy Steamer Pros wording, brand assets, logo, photos, review text, ratings, awards, phone/email, owner names, or business metrics.
- Competitor-specific numbers such as 700+ reviews, 701 reviews, 18+ years, 180+ Nextdoor recommendations, and its listed business hours are reference-only and must never be presented as facts about our business.
- Build original homepage copy and use only our own verified business details, service list, testimonials, credentials, images and service-area information.

## 14. Steamer Pros Los Gatos city-page content reference (user-confirmed)

**Classification:** The user explicitly identifies this latest supplied content as a **city landing page** reference, specifically Steamer Pros' Los Gatos, California page. It is separate from the homepage reference in Section 13 and from the reusable city-page template in Section 4.

Reference URL: https://steamerpros.com/carpet-cleaning-los-gatos-ca/

### Page content and flow observed in the supplied text

1. **City-specific hero:** Headline focused on carpet cleaning in Los Gatos, CA and competitor's review claim; short sales copy; call/text, Book Now, Free Estimate and commercial-cleaning anchor CTAs; guarantee badge and decorative wave.
2. **Premium service / trust-benefits section:** City-focused introduction followed by benefits: review count, limited daily bookings, service guarantee, family-owned positioning, years of experience, workmanship/equipment, licensing/certification/insurance, cleaning-solution claims, and community support. Treat all metrics and credentials as competitor-only claims.
3. **Residential image and community feature:** Los Gatos residential carpet-cleaning image and community-giving/sponsorship callout.
4. **City services introduction:** Los Gatos-specific company/service introduction and supporting van image; explains service approach, products/equipment and free phone estimates.
5. **Commercial carpet cleaning:** City-specific commercial service heading and paragraph, followed by types of commercial properties served (offices, theaters, schools, churches, hotels, department stores, retail, restaurants, medical offices, convention centers, senior living and daycares), commercial results image and CTA.
6. **Services grid:** Residential and commercial carpet cleaning, pet stain/odor removal, area rug, upholstery, leather, fiber protector, tile/grout, natural stone, grout sealing and hardwood floor cleaning. These are competitor's listed services, not assumed services for our business.
7. **Customer reviews:** Review-count headline, Trustindex/Google/Yelp references, review excerpts, reviewer names and dates, and More Reviews link. Never reproduce competitor review content as our testimonials.
8. **Nextdoor / community recognition:** Neighborhood Favorite and historical Nextdoor badges, recommendations claim, Nextdoor review imagery and link. Only show recognition earned by our own business.
9. **Company/owner introduction:** Residential and commercial service scope, owner sign-off (Raymond & Sandra) and results CTA. Names and claims are competitor-specific and must not be reused.
10. **Results and video gallery:** Carpet/rug and other cleaning-result images, More Results and Watch Videos links, decorative wave and five-star graphic.
11. **FAQs:** Product safety, licensing/insurance, pricing, drying time and other services; answers must be written from our actual policies and capabilities.
12. **Transformations gallery:** Multiple result images with More Results and Watch Videos links.
13. **Service areas and map:** Los Gatos and surrounding-area introduction, Service Areas link and embedded Google map. Our version must show only confirmed locations actually served.
14. **Footer:** Logo, phone, email, business hours, Nextdoor/social links, quick links, copyright, Privacy Policy and sitemap.

### City-page-specific SEO and implementation observations

- City keyword and location are prominent in the title/H1 and are repeated naturally in relevant section headings and body copy.
- Hero uses a city-specific primary heading and local service introduction.
- The page has dedicated commercial carpet-cleaning content with a same-page anchor link.
- Service cards provide links/entry points for individual service categories.
- Reviews, recognition, results, FAQs and service-area/map content reinforce local relevance and conversion.
- Create unique, useful copy for each confirmed city; do not simply swap “Los Gatos” for another city in the same paragraphs.
- Avoid keyword stuffing and unsupported “#1”, “best”, “premium”, review-count, experience, license, guarantee or rating claims.
- Use original or licensed images; do not copy Steamer Pros' photographs, badges, logo or review material.
- The Los Gatos URL is a competitor example only. It does not confirm that Los Gatos, California is one of our target cities.

### City-page reference guardrails

- This Section 14 is a **city-page reference**, unlike Section 13 which is the **homepage reference**.
- Keep the standard 11-section city template in Section 4 as the reusable baseline; Section 14 records the more detailed competitor example and its visible flow.
- Do not treat Steamer Pros' 700+ / 701 reviews, 18+ years, 180+ Nextdoor recommendations, business hours, phone/email, owner names, credentials, awards, guarantees or services as facts about our business.
- Build our own city page only after the target state/city and business information are confirmed.


## 15. Confirmed project direction and Next.js implementation (8 Dec 2026)

### Confirmed project decisions
- Target market/state: Idaho, USA (state code: `id`).
- Target locations: 50 selected Idaho communities. Boise City, Meridian and Nampa were removed; Wilder, Spirit Lake and Parma were added.
- Service + city URL convention: `/{service-slug}-{city-slug}-id/`.
- General city URL convention: `/carpet-cleaning-{city-slug}-id/`.
- Planned service + city inventory: 8 proposed services × 50 locations = 400 combinations. This is a planning target, not an instruction to publish thin or unvalidated pages.
- Design direction: conversion-focused. Prioritize clear calls to action, estimate requests, easy contact paths, service discovery, trust through verified facts, and mobile usability.
- Framework: Next.js App Router with TypeScript and Tailwind CSS. GitHub repository remains the source of truth.

### Current 50 target locations
1. Idaho Falls
2. Caldwell
3. Pocatello
4. Coeur d'Alene
5. Twin Falls
6. Post Falls
7. Rexburg
8. Lewiston
9. Eagle
10. Kuna
11. Moscow
12. Ammon
13. Mountain Home
14. Hayden
15. Chubbuck
16. Star
17. Jerome
18. Blackfoot
19. Garden City
20. Burley
21. Rathdrum
22. Middleton
23. Hailey
24. Sandpoint
25. Payette
26. Emmett
27. Fruitland
28. Rupert
29. Weiser
30. Preston
31. Rigby
32. Kimberly
33. Shelley
34. American Falls
35. Buhl
36. Lincoln
37. McCall
38. St. Anthony
39. Gooding
40. Heyburn
41. Ketchum
42. Grangeville
43. Hidden Springs
44. Orofino
45. Mountain Home AFB
46. Salmon
47. Soda Springs
48. Wilder
49. Spirit Lake
50. Parma

Note: Lincoln, Hidden Springs and Mountain Home AFB may be census-designated places or other non-incorporated communities rather than incorporated cities. Validate local demand and business coverage before treating each as a dedicated SEO landing page.

### Proposed service categories (not yet business-confirmed)
1. Residential Carpet Cleaning
2. Commercial Carpet Cleaning
3. Upholstery Cleaning
4. Area Rug Cleaning
5. Pet Stain & Odor Removal
6. Tile & Grout Cleaning
7. Hardwood Floor Cleaning
8. Carpet Protection

These are proposed from the competitor/reference planning and must be confirmed with the business before final service navigation, dedicated service pages, or service-city pages are published.

### Initial implementation milestone
The repository now contains a Next.js 15 App Router starter with TypeScript, Tailwind CSS, Lucide icons, a conversion-focused homepage, shared site configuration, and a README. The homepage includes a hero with estimate CTA, service cards, customer-first benefits, a three-step process, an estimate-form UI placeholder, FAQs and footer navigation.

### Launch safeguards and outstanding requirements
- The estimate form is not connected to a backend/CRM yet and is visibly marked as pending.
- Business phone, email, domain, hours, actual brand identity, credentials, guarantees, reviews and service availability remain unprovided/unverified; do not invent or publish them.
- Proposed service categories need business confirmation.
- Replace illustrative imagery with original or properly licensed business imagery before launch.
- Homepage metadata currently uses noindex until business details, content and domain are finalized.
- Run dependency installation, TypeScript checks, lint/build checks and responsive QA before deployment.
- Do keyword research and local demand validation before generating the 400 service-city pages.
- Publish only unique, useful pages for places genuinely served; avoid doorway pages and city-name-swapped copy.
