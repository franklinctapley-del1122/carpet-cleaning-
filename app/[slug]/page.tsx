import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, ClipboardList, Sparkles } from "lucide-react";
import { proposedServices, serviceCities, siteConfig } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";

type Props = { params: Promise<{ slug: string }> };

const serviceDetails: Record<string, { intro: string; benefits: string[]; process: string[]; factors: string[]; faqs: { q: string; a: string }[] }> = {
  "residential-carpet-cleaning": {
    intro: "Carpet in living rooms, bedrooms, hallways and stairs experiences different levels of daily use. A suitable cleaning plan starts by understanding the carpet fibre, visible soil, spots, traffic patterns and any care instructions. Share the number of rooms and the condition of the carpet so the scope can be discussed before an estimate is prepared.",
    benefits: ["Discuss routine soil and traffic-lane buildup", "Identify visible spots and areas needing extra attention", "Consider carpet fibre, backing and manufacturer care guidance", "Plan the work around the rooms and access available"],
    process: ["Describe the rooms, stairs and approximate sizes", "Point out stains, pet concerns and previous treatments", "Review carpet material and any care-label information", "Confirm the proposed scope, estimate and appointment availability"],
    factors: ["Number and size of rooms", "Carpet fibre, construction and overall condition", "Stain type, age and previous cleaning attempts", "Furniture, access and location"],
    faqs: [
      { q: "How do I prepare my home for carpet cleaning?", a: "Pick up small items and breakables, secure pets and identify areas of concern. Ask the service team which furniture, if any, should be moved before the appointment." },
      { q: "Can every carpet be cleaned the same way?", a: "No. Fibre type, backing, dyes, construction and manufacturer instructions affect the appropriate method. Share any carpet-care information before work is planned." },
      { q: "How long will the carpet take to dry?", a: "Drying varies with the cleaning method, carpet construction, humidity, airflow and room conditions. Ask for an estimate based on your specific carpet and property." }
    ]
  },
  "area-rug-cleaning": {
    intro: "Area rugs can be made from wool, cotton, synthetic fibres, blends and specialty materials. Their dyes, backing, fringe, construction and previous treatments all matter when selecting a care approach. Provide the rug dimensions, fibre details if known and photographs of any concerns so suitability can be reviewed.",
    benefits: ["Consider fibre and rug construction before cleaning", "Discuss spots, odours, fringe and backing concerns", "Take colour stability and care-label guidance into account", "Review whether the rug needs a specialised assessment"],
    process: ["Share rug dimensions and material, if known", "Describe stains, odours, wear or colour concerns", "Mention fringe, backing and previous cleaning", "Confirm the recommended scope and estimate before proceeding"],
    factors: ["Natural or synthetic fibre and weave", "Dye stability and colour transfer risk", "Backing, fringe and structural condition", "Size, soil level and stain history"],
    faqs: [
      { q: "Can wool and synthetic rugs use the same cleaning method?", a: "Not necessarily. Fibre, dyes, weave and construction influence the care method. The rug should be assessed before a process is selected." },
      { q: "Should I provide the rug dimensions?", a: "Yes. Approximate length and width help describe the project and prepare an estimate." },
      { q: "Can old rug stains always be removed?", a: "No stain-removal result can be guaranteed. Outcomes depend on the stain, dye, fibre, age and previous treatment." }
    ]
  },
  "pet-stain-odor-removal": {
    intro: "Pet accidents can affect more than the visible carpet surface. Depending on the amount and age of contamination, residue may reach the carpet backing or underlay. Describe the affected area, how long the issue has been present and any previous treatments so the team can discuss realistic options.",
    benefits: ["Discuss visible pet spots and affected areas", "Consider odour concerns as well as surface appearance", "Review carpet, backing and possible pad involvement", "Set realistic expectations based on stain history and material"],
    process: ["Identify each affected area and approximate size", "Explain whether the issue is recent or recurring", "Share any products or treatments already used", "Review material suitability and expected limitations"],
    factors: ["Age and frequency of accidents", "Whether contamination reached backing or pad", "Carpet fibre, dyes and prior cleaning products", "Extent of the affected area and access"],
    faqs: [
      { q: "Can pet odour be removed completely?", a: "A complete result cannot be promised. Odour may remain if contamination has reached the backing, pad or subfloor. An assessment helps set expectations." },
      { q: "Should I treat a pet stain before the appointment?", a: "Avoid mixing household chemicals or applying untested products. Tell the team what has already been used so material compatibility can be considered." },
      { q: "Do older pet stains need special attention?", a: "Older or recurring spots may be more difficult because residue can penetrate deeper layers. Share the history and affected locations." }
    ]
  },
  "carpet-protection": {
    intro: "Carpet and fibre protectors are treatments intended for compatible materials and should be considered in line with carpet manufacturer guidance. Suitability depends on fibre type, existing treatments, carpet condition and the product being considered. Discuss the carpet details before deciding whether a protector is appropriate.",
    benefits: ["Review whether the carpet fibre is compatible", "Discuss care guidance and existing treatments", "Understand product limitations and maintenance needs", "Consider protection as part of an overall carpet-care plan"],
    process: ["Identify the carpet brand or fibre, if known", "Share its age, condition and previous treatments", "Review compatible products and manufacturer guidance", "Confirm the product, scope and estimate before application"],
    factors: ["Fibre type and manufacturer recommendations", "Existing protector or coating", "Carpet condition and cleaning history", "Product instructions and maintenance requirements"],
    faqs: [
      { q: "Does carpet protector make carpet stain-proof?", a: "No. Protector should not be described as making carpet stain-proof. Spills still need prompt, appropriate attention." },
      { q: "Can every carpet receive protector?", a: "No. Product compatibility depends on fibre, finish, existing treatments and manufacturer guidance." },
      { q: "When should protector be considered?", a: "Discuss timing after the carpet's condition and cleaning needs have been reviewed. Follow the product and carpet manufacturer's instructions." }
    ]
  },
  "tile-grout-cleaning": {
    intro: "Tile and grout collect soil differently from carpet. Surface type, grout condition, textured finishes, existing sealers and previous cleaning products affect the appropriate approach. Share whether the surface is ceramic, porcelain or another material, and describe the areas and buildup you want assessed.",
    benefits: ["Assess tile type and grout condition", "Discuss soil in joints, textured surfaces and traffic areas", "Consider existing sealers and previous products", "Separate cleaning needs from repairs or regrouting"],
    process: ["Identify the tile material if known", "Describe the rooms and approximate square footage", "Point out damaged grout, loose tiles or heavy buildup", "Review a suitable cleaning scope and any limitations"],
    factors: ["Tile material, texture and finish", "Grout type, age and condition", "Existing sealer, coatings or cleaning residues", "Access, area size and level of buildup"],
    faqs: [
      { q: "Can all tile floors be cleaned with the same products?", a: "No. Products and methods should be compatible with the tile, grout and finish. Identify the surface before selecting a treatment." },
      { q: "Does cleaning repair cracked grout?", a: "Cleaning does not replace grout repair or regrouting. Mention cracks, missing grout or loose tiles so the scope can be clarified." },
      { q: "Is grout sealing included with cleaning?", a: "Grout sealing is listed separately. Ask whether it is suitable for your grout and whether preparation is needed." }
    ]
  },
  "natural-stone-cleaning": {
    intro: "Natural stone surfaces vary in porosity, mineral composition and finish. Marble, travertine, limestone, slate and granite do not all respond to the same products or methods. Share the stone type if known, the finish and any etching, dullness or staining before a cleaning plan is discussed.",
    benefits: ["Identify stone type and finish before selecting care", "Consider etching, staining and surface wear separately", "Avoid assuming acidic or abrasive products are suitable", "Discuss maintenance guidance for the specific stone"],
    process: ["Name the stone or provide a photograph", "Describe the finish and visible concerns", "Share previous cleaners, sealers or treatments", "Review suitable care options and any work outside cleaning scope"],
    factors: ["Stone type, porosity and finish", "Etching, scratches, stains or other damage", "Existing sealer and previous treatments", "Area size and access"],
    faqs: [
      { q: "Can natural stone be cleaned with ordinary household cleaners?", a: "Some household cleaners may damage sensitive stone or finishes. Use products recommended for the identified stone and its care instructions." },
      { q: "Can cleaning remove etching or scratches?", a: "Cleaning and restoration are different tasks. Etching, scratches and surface damage may require specialist restoration rather than routine cleaning." },
      { q: "Do you need to know the stone type?", a: "Yes, if known. A photograph and details about the finish can help the team assess the surface before recommending an approach." }
    ]
  },
  "grout-sealing": {
    intro: "Grout sealer may help suitable grout resist absorption of spills and soil, but it is not a substitute for cleaning, repair or proper maintenance. Grout must be in an appropriate condition and prepared according to product instructions. Existing sealer and tile material should be identified first.",
    benefits: ["Review whether grout is suitable for sealing", "Consider existing coatings and sealer condition", "Discuss preparation and curing requirements", "Understand maintenance and product limitations"],
    process: ["Describe the tile and grout type", "Mention when the floor was last sealed, if known", "Identify damaged, loose or missing grout", "Confirm preparation, product suitability and estimate"],
    factors: ["Grout material and current condition", "Existing sealer or coating", "Tile material and surface finish", "Product instructions and curing conditions"],
    faqs: [
      { q: "Does grout sealer make grout waterproof?", a: "Do not assume it makes the installation waterproof. Sealer performance depends on the product, grout and installation; follow manufacturer instructions." },
      { q: "Can damaged grout be sealed?", a: "Damaged or missing grout may need repair before sealing. The condition should be reviewed first." },
      { q: "How often should grout be resealed?", a: "There is no single interval for every installation. Follow the sealer manufacturer's guidance and consider traffic, cleaning and wear." }
    ]
  },
  "upholstery-cleaning": {
    intro: "Professional upholstery cleaning starts with identifying the furniture fabric and checking its manufacturer care instructions—not by applying one cleaning method to every sofa or chair. Upholstery may contain cotton, linen, wool, polyester, microfiber, rayon, blends, delicate dyes, backing fabrics and foam or other cushion fillings. These materials can react differently to moisture, heat, agitation and cleaning products. Before an estimate is prepared, describe the item, share its care label and point out stains, odours, wear or previous treatments.",
    benefits: ["Address everyday soil, body oils and visible use marks where material-safe cleaning is suitable", "Assess food and drink spots, pet-related marks and odour concerns without promising complete removal", "Choose a care approach based on fabric identification, label guidance and colour-stability considerations", "Help protect seams, backing, cushion construction and delicate upholstery from unsuitable treatment"],
    process: ["Identify each item: sofa, sectional, loveseat, dining chair, recliner or other upholstered furniture", "Photograph the manufacturer care tag and any fabric-content label; include a clear photo of the whole item", "Point out stains, pet accidents, worn areas, loose seams and any products previously applied", "Have the fabric and condition assessed; confirm the proposed method, limitations, estimate and appointment availability before work begins"],
    factors: ["Fabric fibre, weave, dye stability and manufacturer care-code instructions", "Whether the care tag indicates water-based, solvent-based, either-type or vacuum-only care", "Cushion filling, backing, seams, trims, buttons and structural condition", "Stain type, age, previous spot treatments, odour source, item size and access"],
    faqs: [
      { q: "What do the upholstery cleaning codes W, S, WS and X mean?", a: "They are common care-label symbols: W generally indicates water-based cleaning; S indicates a solvent-based cleaning product; WS or W/S indicates that either type may be permitted; and X generally means vacuum or light brushing only. Always follow the specific manufacturer's label and do not treat this summary as permission to use a product without checking fabric compatibility." },
      { q: "Can every sofa be steam cleaned or wet cleaned?", a: "No. Some fabrics, dyes, backing materials and cushion constructions may be damaged by excess moisture or heat. The care label and a material assessment should guide the method; an X-coded item may not be suitable for wet cleaning." },
      { q: "What should I do before an upholstery cleaning appointment?", a: "Remove small personal items, clear access around the furniture and identify stains or delicate areas. Avoid applying new spotters, solvents or home remedies before the assessment, and tell the cleaner what products have already been used." },
      { q: "Can upholstery stains and pet odours always be removed?", a: "No. Results depend on the stain or odour source, how long it has been present, fabric and dye stability, previous treatments and whether contamination reached the cushion or inner materials. Some stains are permanent and some odours need further investigation." },
      { q: "How long does upholstered furniture take to dry?", a: "Drying time varies with the approved cleaning method, fabric, cushion construction, room temperature, humidity and airflow. Ask for an item-specific estimate and follow the cleaner's post-care instructions." },
      { q: "How often should a sofa be professionally cleaned?", a: "There is no single schedule for every household. Usage, pets, children, allergies, fabric type and the manufacturer's care guidance all affect maintenance frequency. Follow the furniture maker's instructions and arrange an assessment when visible soil or odours build up." }
    ]
  },
  "hardwood-floor-cleaning": {
    intro: "Hardwood floors need care that matches their finish and manufacturer's maintenance instructions. Solid and engineered wood, site-finished floors and factory finishes can have different limitations. Share the floor type if known, the finish and any concerns such as dullness, residue or surface wear.",
    benefits: ["Identify the floor finish before choosing a method", "Discuss surface soil and cleaning-product residue", "Avoid excessive moisture and unsuitable chemicals", "Separate routine cleaning from refinishing or repair"],
    process: ["Describe the floor and whether it is solid or engineered", "Share manufacturer or installation guidance if available", "Point out scratches, worn finish or moisture concerns", "Review a compatible cleaning scope and estimate"],
    factors: ["Wood type and finish", "Manufacturer maintenance instructions", "Existing coatings, waxes or residues", "Surface wear, moisture sensitivity and access"],
    faqs: [
      { q: "Can hardwood floors be steam cleaned?", a: "Do not assume steam is suitable. Heat and moisture can damage some wood floors and finishes; follow the floor manufacturer's care instructions." },
      { q: "Does cleaning remove scratches?", a: "Routine cleaning does not repair scratches or worn finish. Those concerns may require refinishing or repair." },
      { q: "What information should I provide?", a: "Share whether the floor is solid or engineered, its finish if known, the room size and any care instructions." }
    ]
  },
  "commercial-carpet-cleaning": {
    intro: "Commercial carpeted spaces have different schedules, traffic patterns and access requirements from homes. Offices, reception areas, retail spaces and shared facilities may need work planned around operating hours and building access. Describe the property, carpeted area, traffic levels and preferred service window so the project can be reviewed.",
    benefits: ["Discuss traffic lanes and high-use areas", "Plan around business operations and access", "Review approximate carpeted square footage", "Clarify furniture, security and building requirements"],
    process: ["Share the property type and service address or ZIP code", "Estimate the carpeted area and number of spaces", "Describe traffic levels and visible concerns", "Discuss access, timing, scope and estimate requirements"],
    factors: ["Total carpeted area and layout", "Traffic levels and carpet condition", "Operating hours and access restrictions", "Furniture, security and scheduling needs"],
    faqs: [
      { q: "Can commercial cleaning be scheduled outside business hours?", a: "Scheduling options must be confirmed for the property and service area. Include preferred days and time windows in your request." },
      { q: "What information helps prepare a commercial estimate?", a: "Provide property type, approximate square footage, room count, traffic levels, location and any access or timing requirements." },
      { q: "Can you plan recurring maintenance?", a: "Ask about availability for a maintenance arrangement. Frequency and scope should be based on the facility's needs and confirmed service capacity." }
    ]
  },
  "leather-cleaning": {
    intro: "Leather furniture and accessories can have different finishes, coatings and levels of sensitivity. Aniline, protected and specialty leathers may require different care, and some surface changes are wear or damage rather than removable soil. Share the item type, any care label and photographs of the affected areas.",
    benefits: ["Consider leather type and surface finish", "Discuss soil separately from cracking, fading or wear", "Review previous conditioners and cleaning products", "Set expectations before any treatment is selected"],
    process: ["Identify the item and leather type if known", "Photograph the full item and areas of concern", "Share previous products or treatments", "Confirm suitability and scope before proceeding"],
    factors: ["Leather type, finish and coating", "Colour, age and current condition", "Previous cleaners, conditioners or protectors", "Nature of the marks and item construction"],
    faqs: [
      { q: "Can all leather use the same cleaner?", a: "No. Leather types and finishes vary. A product suitable for one finish may be unsuitable for another." },
      { q: "Can cleaning repair cracked or faded leather?", a: "Cleaning does not repair structural cracks, colour loss or worn finishes. Those issues may need specialist restoration." },
      { q: "Should I apply conditioner before cleaning?", a: "Avoid applying untested products before assessment. Share any products already used so compatibility can be considered." }
    ]
  }
};

const cityDescriptions: Record<string, string> = {
  "Boise City": "For homes, rental properties and workplaces in Boise City, start by identifying the rooms or surfaces that need attention and the ZIP code for the property.",
  "Meridian": "For a property in Meridian, share the carpeted rooms, surface types and any stain or odour concerns so the service request can be reviewed.",
  "Nampa": "If your property is in Nampa, include the property type, approximate room or floor area and the cleaning concerns you want to discuss.",
  "Idaho Falls": "For an Idaho Falls property, describe the carpet, rug or hard-floor surfaces involved and provide the ZIP code to check current coverage.",
  "Caldwell": "Caldwell customers can outline the rooms, furniture or flooring involved and any visible concerns when asking about a cleaning estimate.",
  "Pocatello": "For a Pocatello cleaning enquiry, share the property type, approximate area and the surfaces that need care.",
  "Coeur d'Alene": "For a Coeur d'Alene property, identify the surface material and condition, then provide the ZIP code for an availability check.",
  "Twin Falls": "If the property is in Twin Falls, describe the carpeted area, any pet-related concerns and the type of service you want to discuss.",
  "Post Falls": "Post Falls enquiries should include the property type, approximate room count and any carpet, rug or floor-care concerns.",
  "Rexburg": "For a Rexburg property, share the surface type, project size and preferred timing so the request can be reviewed.",
  "Lewiston": "Lewiston customers can provide the property ZIP code, rooms or items involved and the condition of the surfaces needing attention.",
  "Eagle": "For an Eagle property, outline the rooms, stairs, rugs or furniture involved and any particular stains or care concerns.",
  "Kuna": "For a Kuna cleaning request, share the property type, approximate carpeted area and the service you want to ask about.",
  "Moscow": "Moscow enquiries can include the property ZIP code, surface material, room count and any timing or access requirements.",
  "Ammon": "For an Ammon property, describe the rooms or surfaces, visible soil and any previous treatment before requesting an estimate.",
  "Mountain Home": "Mountain Home customers should provide the property location, type of surface and approximate project size for an availability review.",
  "Hayden": "For a Hayden property, identify the rooms or items involved and share any fibre, stain or odour information you know.",
  "Chubbuck": "Chubbuck enquiries can outline the property type, surface condition and preferred timing for the requested service.",
  "Star": "For a Star property, provide the ZIP code, approximate area and details about the carpet, rugs or flooring to be cleaned.",
  "Jerome": "Jerome customers can describe the rooms or commercial areas, traffic levels and specific cleaning concerns.",
  "Blackfoot": "For a Blackfoot property, share the surface type, approximate size and any spots, odours or maintenance concerns.",
  "Garden City": "Garden City enquiries should include the property type, ZIP code and whether the request is for carpet, rugs, upholstery or hard floors.",
  "Burley": "For a Burley property, provide the rooms or items involved and a short description of their condition.",
  "Rathdrum": "Rathdrum customers can share the project size, surface material and preferred service window when checking availability.",
  "Middleton": "For a Middleton property, describe the carpeted areas or other surfaces and include the ZIP code for a coverage check.",
  "Hailey": "Hailey enquiries can include the property type, room count, surface material and any special care instructions.",
  "Sandpoint": "For a Sandpoint property, share the ZIP code and describe the carpet, rug or floor-care work you want assessed.",
  "Payette": "Payette customers can outline the rooms or business areas, approximate size and the concerns that prompted the cleaning request.",
  "Emmett": "For an Emmett property, provide the surface type, project size and any stains, odours or previous cleaning history.",
  "Fruitland": "Fruitland enquiries should include the property type, ZIP code and the rooms or items needing attention.",
  "Rupert": "For a Rupert property, describe the carpet or hard-floor surfaces, condition and preferred timing.",
  "Weiser": "Weiser customers can share the approximate project size, property type and any specific surface-care concerns.",
  "Preston": "For a Preston property, provide the ZIP code, surface material and a brief description of the work requested.",
  "Rigby": "Rigby enquiries can outline the rooms, traffic levels and any stains or odours that need to be discussed.",
  "Kimberly": "For a Kimberly property, share the room count, surface type and any care-label or manufacturer information available.",
  "Shelley": "Shelley customers can describe the property, carpeted areas and any spots, wear or odour concerns.",
  "American Falls": "For an American Falls property, provide the ZIP code, approximate area and the service category you want to discuss.",
  "Buhl": "Buhl enquiries should include the surface type, condition and approximate size of the rooms or items involved.",
  "Lincoln": "For a Lincoln property, share the location details, project size and any particular carpet or floor-care concerns.",
  "McCall": "McCall customers can provide the property type, surface material and preferred service window when asking about availability.",
  "St. Anthony": "For a St. Anthony property, describe the rooms, rugs or flooring and include the ZIP code for a service-area check.",
  "Gooding": "Gooding enquiries can include the property type, approximate area and details about the surface condition.",
  "Heyburn": "For a Heyburn property, share the carpet or flooring type, room count and any stains or odours to review.",
  "Ketchum": "Ketchum customers can describe the property, surface materials and any care requirements or access considerations.",
  "Grangeville": "For a Grangeville property, provide the ZIP code and outline the rooms, items or flooring that need attention.",
  "Hidden Springs": "Hidden Springs enquiries should include the property type, rooms involved and any specific surface-care concerns.",
  "Orofino": "For an Orofino property, share the surface type, approximate project size and preferred timing.",
  "Mountain Home AFB": "For a Mountain Home AFB-area enquiry, provide the property location and any access or scheduling requirements that may apply.",
  "Salmon": "Salmon customers can describe the property, carpet or floor surfaces and any stains, odours or maintenance needs.",
  "Soda Springs": "For a Soda Springs property, include the ZIP code, project size and service category so local availability can be reviewed."
};

export function generateStaticParams() {
  return [
    ...proposedServices.map((service) => ({ slug: service.slug })),
    ...serviceCities.map((city) => ({ slug: `carpet-cleaning-${city.slug}-id` })),
    ...proposedServices.flatMap((service) => serviceCities.map((city) => ({ slug: `${service.slug}-${city.slug}-id` }))),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = proposedServices.find((item) => item.slug === slug);
  const city = serviceCities.find((item) => `carpet-cleaning-${item.slug}-id` === slug);
  const serviceCity = proposedServices.flatMap((serviceItem) => serviceCities.map((cityItem) => ({ service: serviceItem, city: cityItem, slug: `${serviceItem.slug}-${cityItem.slug}-id` }))).find((item) => item.slug === slug);
  if (serviceCity) {
    const title = `${serviceCity.service.title} in ${serviceCity.city.name}, Idaho`;
    const description = `${serviceCity.service.title} information for ${serviceCity.city.name}, Idaho. Share your ZIP code and project details to confirm current availability and request an estimate.`;
    return { title, description, alternates: { canonical: `/${slug}/` }, robots: { index: false, follow: true }, openGraph: { title: `${title} | ${siteConfig.name}`, description, type: "website" } };
  }
  if (service) {
    const title = `${service.title} in Idaho`;
    const description = service.description.length > 155 ? service.description.slice(0, 152).trimEnd() + "..." : service.description;
    return { title, description, alternates: { canonical: `/${service.slug}/` }, openGraph: { title: `${title} | ${siteConfig.name}`, description, type: "website" } };
  }
  if (city) {
    const title = `Carpet Cleaning in ${city.name}, Idaho`;
    const description = `Explore carpet and floor-care services in ${city.name}, Idaho. Share your ZIP code and project details to ask about current availability and an estimate.`;
    return { title, description, alternates: { canonical: `/carpet-cleaning-${city.slug}-id/` }, robots: { index: false, follow: true }, openGraph: { title: `${title} | ${siteConfig.name}`, description, type: "website" } };
  }
  return { title: "Page not found" };
}

function RelatedServices({ currentSlug }: { currentSlug?: string }) {
  const related = proposedServices.filter((item) => item.slug !== currentSlug);
  return <section className="section-space bg-white"><div className="container-shell"><p className="eyebrow text-forest">More cleaning options</p><h2 className="mt-3 text-3xl font-black text-ink">Explore related services</h2><div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{related.map((item) => <Link key={item.slug} href={`/${item.slug}/`} className="rounded-xl border border-slate-200 p-4 font-bold text-forest transition hover:bg-sand">{item.title} <ArrowRight size={15} className="inline" /></Link>)}</div></div></section>;
}

function CityLanding({ cityName, citySlug }: { cityName: string; citySlug: string }) {
  const cityServices = proposedServices;
  const description = cityDescriptions[cityName] ?? `For a property in ${cityName}, Idaho, share the ZIP code, surface type and project details to ask about current service availability.`;
  const faqs = [
    { q: `Do you currently serve ${cityName}, Idaho?`, a: `Service coverage can change and must be confirmed for the exact address. Share your ${cityName} ZIP code before making appointment plans.` },
    { q: `What carpet and floor-care services can I ask about in ${cityName}?`, a: "The service menu includes residential and commercial carpet cleaning, area rugs, pet stain and odor treatment, upholstery, tile and grout, natural stone, grout sealing, hardwood floors, carpet protection and leather care. Confirm which services are currently available for your location." },
    { q: "What information should I include in an estimate request?", a: "Provide your ZIP code, property type, approximate room or floor area, surface material and a description of stains, odours or other concerns." },
    { q: "Do you publish fixed prices for this city?", a: "No city-specific price list has been confirmed. Estimate scope depends on the surface, size, condition, requested service and location." }
  ];
  return <main className="min-h-screen bg-white"><SiteHeader />
    <section className="bg-[#103d32] py-20 text-white sm:py-24"><div className="container-shell"><div className="flex flex-wrap gap-4"><Link href="/service-areas/" className="inline-flex items-center gap-2 text-sm font-bold text-white/75 hover:text-white"><ArrowLeft size={16}/> All Idaho service areas</Link><Link href="/services/" className="inline-flex items-center gap-2 text-sm font-bold text-white/75 hover:text-white">Explore all services <ArrowRight size={15}/></Link></div><p className="mt-9 text-xs font-extrabold uppercase tracking-[.18em] text-[#ffc36f]">Idaho Carpet Care · Local service information</p><h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">Carpet Cleaning in {cityName}, Idaho</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-white/80">{description} Contact the business with your ZIP code to confirm whether the address is currently within its service area.</p><Link href="/#estimate" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f4a340] px-7 py-4 font-extrabold text-[#1b2b24]">Ask About Availability <ArrowRight size={18}/></Link></div></section>
    <section className="section-space"><div className="container-shell grid gap-12 lg:grid-cols-[1.1fr_.9fr]"><div><p className="eyebrow text-forest">Planning a local cleaning project</p><h2 className="mt-4 text-3xl font-black tracking-tight text-ink">Carpet and floor care enquiries for {cityName}</h2><p className="mt-5 leading-8 text-slate-600">The right service depends on the surface and its condition. Carpet fibre, rug construction, upholstery care codes, tile material, grout condition and hardwood finish can all affect which methods are suitable. Describe what needs attention rather than assuming every surface can be treated in the same way.</p><p className="mt-4 leading-8 text-slate-600">For a useful estimate discussion, include the property type, ZIP code, approximate room count or square footage, visible spots or odours, previous treatments and preferred timing. If you are unsure about a material, a clear photograph and any care-label information can help the team understand the request.</p><h3 className="mt-8 text-xl font-extrabold text-ink">Services to explore</h3><div className="mt-5 grid gap-3 sm:grid-cols-2">{cityServices.map(item=><Link key={item.slug} href={`/${item.slug}-${citySlug}-id/`} className="rounded-xl border border-slate-200 p-4 font-bold text-forest hover:bg-sand">{item.title} in {cityName} <ArrowRight size={15} className="inline"/></Link>)}</div></div><aside className="h-fit rounded-3xl bg-sand p-8"><MapPin className="text-forest" size={25}/><p className="eyebrow mt-4 text-forest">Check your address</p><h2 className="mt-3 text-2xl font-black text-ink">Ask about service in {cityName}.</h2><p className="mt-4 leading-7 text-slate-600">Include your ZIP code, property type and the service you need. Do not assume that a city listing guarantees coverage at every address.</p><Link href="/#estimate" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 font-extrabold text-white">Request an Estimate <ArrowRight size={17}/></Link></aside></div></section>
    <section className="section-space bg-sand"><div className="container-shell grid gap-6 lg:grid-cols-2">
      <article className="rounded-2xl bg-white p-7"><h2 className="text-2xl font-black text-ink">Residential carpet cleaning in {cityName}</h2><p className="mt-4 leading-7 text-slate-600">Living rooms, bedrooms, hallways and stairs can collect everyday soil and show wear in frequently used areas. Share the room count, carpet condition, visible spots and any pet-related concerns so the cleaning request can be assessed.</p><p className="mt-3 leading-7 text-slate-600">Carpet fibre, backing, stain history and care instructions help determine which approach may be suitable. No particular stain-removal or appearance result should be assumed before the carpet is assessed.</p></article>
      <article className="rounded-2xl bg-white p-7"><h2 className="text-2xl font-black text-ink">Commercial carpet cleaning in {cityName}</h2><p className="mt-4 leading-7 text-slate-600">Offices, retail spaces and other business properties can have different traffic patterns, access requirements and scheduling needs. Describe the property type, approximate carpeted area and preferred service window.</p><p className="mt-3 leading-7 text-slate-600">Include operating hours, furniture or equipment considerations and any building access rules when requesting an estimate.</p></article>
    </div></section>
    <section className="section-space"><div className="container-shell"><p className="eyebrow text-forest">Cleaning options</p><h2 className="mt-3 text-3xl font-black text-ink">Carpet, rug, upholstery and floor-care services in {cityName}</h2><p className="mt-4 max-w-3xl leading-7 text-slate-600">Explore the service categories below. The exact service and address must be checked for current availability.</p><div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{proposedServices.map(item=><Link key={item.slug} href={`/${item.slug}-${citySlug}-id/`} className="rounded-xl border border-slate-200 p-4 font-bold text-forest hover:bg-sand">{item.title} <ArrowRight size={15} className="inline"/></Link>)}</div></div></section>
    <section className="section-space bg-sand"><div className="container-shell grid gap-10 lg:grid-cols-2"><div><p className="eyebrow text-forest">How to get started</p><h2 className="mt-3 text-3xl font-black text-ink">Prepare your cleaning request</h2><ol className="mt-6 space-y-3">{["Share your ZIP code and property type.","List the rooms, furniture or floor areas and approximate sizes.","Describe stains, odours, traffic areas and previous treatments.","Confirm the service scope, estimate and appointment availability."].map((item,i)=><li key={item} className="flex gap-3 rounded-xl bg-white p-4"><span className="font-black text-forest">{i+1}.</span><span className="leading-6 text-slate-700">{item}</span></li>)}</ol></div><div><p className="eyebrow text-forest">Estimate details</p><h2 className="mt-3 text-3xl font-black text-ink">What can affect the estimate?</h2><ul className="mt-6 space-y-3">{["Number and size of rooms or areas","Material, fibre and surface condition","Stain type, age and previous treatment","Furniture, access and scheduling needs"].map(item=><li key={item} className="rounded-xl border border-slate-200 bg-white p-4 text-slate-700">{item}</li>)}</ul></div></div></section>
    <section className="section-space bg-sand"><div className="container-shell max-w-4xl"><p className="eyebrow text-forest">Local service questions</p><h2 className="mt-3 text-3xl font-black text-ink">Carpet cleaning in {cityName}: FAQs</h2><div className="mt-8 space-y-4">{faqs.map((item)=><details key={item.q} className="rounded-2xl border border-slate-200 bg-white p-6"><summary className="cursor-pointer font-extrabold text-ink">{item.q}</summary><p className="mt-4 leading-7 text-slate-600">{item.a}</p></details>)}</div></div></section>
    <RelatedServices />
  </main>;
}

function ServiceCityLanding({ service, city }: { service: (typeof proposedServices)[number]; city: (typeof serviceCities)[number] }) {
  const detail = serviceDetails[service.slug];
  const otherCities = serviceCities.filter((item) => item.slug !== city.slug);
  const relatedServices = proposedServices.filter((item) => item.slug !== service.slug);
  if (!detail) notFound();
  const faqs = [
    { q: `Is ${service.title.toLowerCase()} available in ${city.name}?`, a: `Availability must be confirmed for the exact address. Share your ${city.name} ZIP code and project details before making appointment plans.` },
    { q: `What affects the ${service.title.toLowerCase()} estimate?`, a: `${detail.factors.join("; ")}. The final scope and price should be confirmed for the property before work is scheduled.` },
    { q: `How should I prepare?`, a: `${detail.process[0]}. ${detail.process[1]}. Contact the business if you need preparation guidance for your specific property.` },
    { q: `Can you guarantee a particular cleaning result?`, a: `No specific result should be assumed. Outcomes depend on material, condition, stain history and the suitability of the selected method.` },
  ];
  return <main className="min-h-screen bg-white"><SiteHeader />
    <section className="bg-[#103d32] py-20 text-white sm:py-24"><div className="container-shell"><Link href={`/${service.slug}/`} className="inline-flex items-center gap-2 text-sm font-bold text-white/75 hover:text-white"><ArrowLeft size={16}/> {service.title}</Link><p className="mt-9 text-xs font-extrabold uppercase tracking-[.18em] text-[#ffc36f]">Idaho Carpet Care · Local service information</p><h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight sm:text-6xl">{service.title} in {city.name}, Idaho</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-white/80">{service.description} {cityDescriptions[city.name] ?? `For a property in ${city.name}, Idaho, share the ZIP code and project details.`} Confirm current service availability for your exact address before booking.</p><Link href="/#estimate" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f4a340] px-7 py-4 font-extrabold text-[#1b2b24]">Request an Estimate <ArrowRight size={18}/></Link></div></section>
    <section className="section-space"><div className="container-shell grid gap-12 lg:grid-cols-[1.1fr_.9fr]"><div><p className="eyebrow text-forest">{service.title} overview</p><h2 className="mt-4 text-3xl font-black tracking-tight text-ink">{service.title} for properties in {city.name}</h2><p className="mt-5 leading-8 text-slate-600">{detail.intro}</p><p className="mt-4 leading-8 text-slate-600">For a useful local estimate discussion, provide your {city.name} ZIP code, property type, approximate area, surface or material details, visible concerns and any previous treatments. Local listing does not guarantee coverage; the exact address and requested service must be confirmed.</p><h3 className="mt-9 text-xl font-extrabold text-ink">What this service can help you address</h3><ul className="mt-5 grid gap-3 sm:grid-cols-2">{detail.benefits.map((item)=><li key={item} className="flex gap-3 rounded-xl bg-sand p-4 text-sm leading-6 text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-forest"/>{item}</li>)}</ul><h3 className="mt-9 text-xl font-extrabold text-ink">How to prepare your request</h3><ol className="mt-5 space-y-3">{detail.process.map((item,index)=><li key={item} className="flex gap-4 rounded-xl border border-slate-200 p-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mint text-sm font-black text-forest">{index+1}</span><span className="pt-1 leading-6 text-slate-700">{item}</span></li>)}</ol></div><aside className="h-fit rounded-3xl bg-sand p-8"><MapPin className="text-forest" size={25}/><p className="eyebrow mt-4 text-forest">Local estimate details</p><h2 className="mt-3 text-2xl font-black text-ink">Ask about {service.title.toLowerCase()} in {city.name}.</h2><ul className="mt-5 space-y-3">{detail.factors.map(item=><li key={item} className="flex gap-3 text-sm leading-6 text-slate-700"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-forest"/>{item}</li>)}</ul><p className="mt-6 border-t border-slate-200 pt-5 text-sm leading-7 text-slate-600">Share your ZIP code and project details. Confirm availability, scope and pricing before any appointment is booked.</p><Link href="/#estimate" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 font-extrabold text-white">Request an Estimate <ArrowRight size={17}/></Link></aside></div></section>
    <section className="section-space bg-sand"><div className="container-shell grid gap-10 lg:grid-cols-2"><div><p className="eyebrow text-forest">Preparing your request</p><h2 className="mt-3 text-3xl font-black text-ink">How to prepare for {service.title.toLowerCase()}</h2><ol className="mt-6 space-y-3">{detail.process.map((item,index)=><li key={item} className="flex gap-3 rounded-xl bg-white p-4"><span className="font-black text-forest">{index+1}.</span><span className="leading-6 text-slate-700">{item}</span></li>)}</ol></div><div><p className="eyebrow text-forest">Estimate considerations</p><h2 className="mt-3 text-3xl font-black text-ink">What can affect the estimate?</h2><ul className="mt-6 space-y-3">{detail.factors.map(item=><li key={item} className="rounded-xl border border-slate-200 bg-white p-4 text-slate-700">{item}</li>)}</ul></div></div></section>
    {service.slug === "upholstery-cleaning" && <><section className="section-space"><div className="container-shell"><p className="eyebrow text-forest">Fabric-specific care guide</p><h2 className="mt-3 max-w-3xl text-3xl font-black text-ink">Why upholstery fabric identification matters</h2><p className="mt-5 max-w-4xl leading-8 text-slate-600">A sofa's appearance alone does not reliably identify its fibre or the safest cleaning method. Two similar-looking pieces can have different dyes, backing, finishes and cushion materials. A careful assessment should begin with the manufacturer's care tag, fabric information and a review of the item's condition. Where appropriate, a trained cleaning professional may also check a small, inconspicuous area for colour transfer or other adverse reactions before proceeding.</p><div className="mt-8 grid gap-4 md:grid-cols-2"><article className="rounded-2xl border border-slate-200 p-6"><h3 className="text-lg font-extrabold text-ink">Common upholstery materials</h3><ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600"><li><strong className="text-ink">Polyester and microfiber:</strong> Often used for everyday furniture, but construction, finishes and care labels still determine suitable treatment.</li><li><strong className="text-ink">Cotton and linen:</strong> Natural fibres that may be sensitive to moisture, shrinkage, dye movement or water marks.</li><li><strong className="text-ink">Wool and blends:</strong> Need fibre-aware care; do not assume a method suitable for synthetic fabric will also suit wool.</li><li><strong className="text-ink">Velvet, rayon and specialty fabrics:</strong> May need specialist assessment because pile, texture, dyes or fibre response can be delicate.</li></ul></article><article className="rounded-2xl border border-slate-200 p-6"><h3 className="text-lg font-extrabold text-ink">What a careful assessment checks</h3><ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600"><li>Manufacturer care code and available fabric-content details</li><li>Colour stability, wear, fading, stains and water-mark history</li><li>Seams, trims, buttons, backing and cushion construction</li><li>Previous cleaning products and any areas that need special attention</li></ul></article></div></div></section><section className="section-space bg-sand"><div className="container-shell"><p className="eyebrow text-forest">Practical care advice</p><h2 className="mt-3 text-3xl font-black text-ink">How to care for upholstered furniture between cleanings</h2><div className="mt-7 grid gap-4 md:grid-cols-2"><article className="rounded-2xl bg-white p-6"><h3 className="font-extrabold text-ink">Vacuum gently</h3><p className="mt-2 leading-7 text-slate-600">Use an upholstery attachment where the furniture maker permits it. Work gently around seams, buttons and delicate pile; avoid aggressive brushing that may distort the fabric.</p></article><article className="rounded-2xl bg-white p-6"><h3 className="font-extrabold text-ink">Blot fresh spills</h3><p className="mt-2 leading-7 text-slate-600">If the care instructions allow, gently blot a fresh spill with a clean, white, absorbent cloth. Do not rub, scrub or saturate the fabric, as this can spread the mark or affect the fibres.</p></article><article className="rounded-2xl bg-white p-6"><h3 className="font-extrabold text-ink">Avoid untested products</h3><p className="mt-2 leading-7 text-slate-600">Do not mix household chemicals or apply stain removers, solvents or fragranced products without confirming they are suitable for the fabric and its care code.</p></article><article className="rounded-2xl bg-white p-6"><h3 className="font-extrabold text-ink">Follow the furniture label</h3><p className="mt-2 leading-7 text-slate-600">Manufacturer instructions take priority over generic online advice. If the tag is missing, the fabric is delicate or the stain is significant, seek a material-specific assessment before attempting treatment.</p></article></div></div></section><section className="section-space"><div className="container-shell max-w-4xl"><p className="eyebrow text-forest">Transparent service standards</p><h2 className="mt-3 text-3xl font-black text-ink">What to expect from a responsible upholstery cleaning provider</h2><ul className="mt-6 space-y-3 text-slate-600"><li className="rounded-xl border border-slate-200 p-4 leading-7">A review of the care label, fabric and visible condition before a method is selected.</li><li className="rounded-xl border border-slate-200 p-4 leading-7">A clear explanation of the proposed cleaning approach, price, preparation and any material-related limitations.</li><li className="rounded-xl border border-slate-200 p-4 leading-7">Honest expectations: stain removal, odour removal, colour restoration and complete results should never be guaranteed without assessment.</li><li className="rounded-xl border border-slate-200 p-4 leading-7">Post-cleaning and drying guidance appropriate to the furniture and the method used.</li></ul><p className="mt-5 text-sm leading-7 text-slate-500">Editorial note: This page provides general upholstery-care information. It is not a substitute for the furniture manufacturer's instructions or an on-site fabric assessment. Cleaning methods and service availability must be confirmed by the local provider before booking.</p></div></section></>}
    <section className="section-space bg-sand"><div className="container-shell max-w-4xl"><p className="eyebrow text-forest">Frequently asked questions</p><h2 className="mt-3 text-3xl font-black text-ink">{service.title} in {city.name}: FAQs</h2><div className="mt-8 space-y-4">{faqs.map((item)=><details key={item.q} className="rounded-2xl border border-slate-200 bg-white p-6"><summary className="cursor-pointer font-extrabold text-ink">{item.q}</summary><p className="mt-4 leading-7 text-slate-600">{item.a}</p></details>)}</div></div></section>
    <section className="section-space"><div className="container-shell"><p className="eyebrow text-forest">Related local options</p><h2 className="mt-3 text-3xl font-black text-ink">Other services in {city.name}</h2><div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{relatedServices.map((item)=><Link key={item.slug} href={`/${item.slug}-${city.slug}-id/`} className="rounded-xl border border-slate-200 p-4 font-bold text-forest hover:bg-sand">{item.title} in {city.name} <ArrowRight size={15} className="inline"/></Link>)}</div></div></section>
    <section className="section-space bg-sand"><div className="container-shell"><p className="eyebrow text-forest">Explore more Idaho Carpet Care pages</p><h2 className="mt-3 text-2xl font-black text-ink">Related service and location guides</h2><div className="mt-6 flex flex-wrap gap-3"><Link href={`/${service.slug}/`} className="rounded-xl bg-white px-5 py-3 font-bold text-forest">All {service.title} details</Link><Link href={`/carpet-cleaning-${city.slug}-id/`} className="rounded-xl bg-white px-5 py-3 font-bold text-forest">All cleaning services in {city.name}</Link><Link href="/services/" className="rounded-xl bg-white px-5 py-3 font-bold text-forest">All Idaho cleaning services</Link><Link href="/service-areas/" className="rounded-xl bg-white px-5 py-3 font-bold text-forest">All Idaho service areas</Link><Link href="/about-us/" className="rounded-xl bg-white px-5 py-3 font-bold text-forest">About Idaho Carpet Care</Link><Link href="/contact-us/" className="rounded-xl bg-white px-5 py-3 font-bold text-forest">Contact and estimate requests</Link></div></div></section>
    
  </main>;
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = proposedServices.find((item) => item.slug === slug);
  const city = serviceCities.find((item) => `carpet-cleaning-${item.slug}-id` === slug);
  const serviceCity = proposedServices.flatMap((serviceItem) => serviceCities.map((cityItem) => ({ service: serviceItem, city: cityItem, slug: `${serviceItem.slug}-${cityItem.slug}-id` }))).find((item) => item.slug === slug);
  if (serviceCity) return <ServiceCityLanding service={serviceCity.service} city={serviceCity.city} />;
  if (city) return <CityLanding cityName={city.name} citySlug={city.slug} />;
  if (!service) notFound();
  const detail = serviceDetails[service.slug];
  const related = proposedServices.filter((item) => item.slug !== service.slug);
  if (!detail) notFound();
  return <main className="min-h-screen bg-white"><SiteHeader />
    <section className="bg-[#103d32] py-20 text-white sm:py-24"><div className="container-shell"><Link href="/#services" className="inline-flex items-center gap-2 text-sm font-bold text-white/75 hover:text-white"><ArrowLeft size={16}/> All services</Link><p className="mt-9 text-xs font-extrabold uppercase tracking-[.18em] text-[#ffc36f]">Idaho Carpet Care · Service information</p><h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">{service.title} in Idaho</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-white/80">{service.description} Ask about current availability and request an estimate for your location.</p><Link href="/#estimate" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f4a340] px-7 py-4 font-extrabold text-[#1b2b24]">Request an Estimate <ArrowRight size={18}/></Link></div></section>
    <section className="section-space"><div className="container-shell grid gap-12 lg:grid-cols-[1.1fr_.9fr]"><div><p className="eyebrow text-forest">Service overview</p><h2 className="mt-4 text-3xl font-black tracking-tight text-ink">Understand the service before you book.</h2><p className="mt-5 leading-8 text-slate-600">{detail.intro}</p><h3 className="mt-9 text-xl font-extrabold text-ink">What this service can help you address</h3><ul className="mt-5 grid gap-3 sm:grid-cols-2">{detail.benefits.map(item=><li key={item} className="flex gap-3 rounded-xl bg-sand p-4 text-sm leading-6 text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-forest"/>{item}</li>)}</ul><h3 className="mt-9 text-xl font-extrabold text-ink">How to prepare your request</h3><ol className="mt-5 space-y-3">{detail.process.map((item,index)=><li key={item} className="flex gap-4 rounded-xl border border-slate-200 p-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mint text-sm font-black text-forest">{index+1}</span><span className="pt-1 leading-6 text-slate-700">{item}</span></li>)}</ol></div><aside className="h-fit rounded-3xl bg-sand p-8"><ClipboardList className="text-forest" size={25}/><p className="eyebrow mt-4 text-forest">Estimate information</p><h2 className="mt-3 text-2xl font-black text-ink">What can affect the estimate?</h2><ul className="mt-5 space-y-3">{detail.factors.map(item=><li key={item} className="flex gap-3 text-sm leading-6 text-slate-700"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-forest"/>{item}</li>)}</ul><p className="mt-6 border-t border-slate-200 pt-5 text-sm leading-7 text-slate-600">Share these details with your city or ZIP code. The business should confirm availability, scope and pricing before any appointment is booked.</p><Link href="/#estimate" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 font-extrabold text-white">Request an Estimate <ArrowRight size={17}/></Link></aside></div></section>
    <section className="section-space bg-sand"><div className="container-shell max-w-4xl"><p className="eyebrow text-forest">Frequently asked questions</p><h2 className="mt-3 text-3xl font-black text-ink">{service.title}: FAQs</h2><div className="mt-8 space-y-4">{detail.faqs.map((item)=><details key={item.q} className="rounded-2xl border border-slate-200 bg-white p-6"><summary className="cursor-pointer font-extrabold text-ink">{item.q}</summary><p className="mt-4 leading-7 text-slate-600">{item.a}</p></details>)}</div></div></section>
    <section className="section-space bg-sand"><div className="container-shell"><p className="eyebrow text-forest">Local service pages</p><h2 className="mt-3 text-3xl font-black text-ink">{service.title} by Idaho city</h2><div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{serviceCities.map((cityItem)=><Link key={cityItem.slug} href={`/${service.slug}-${cityItem.slug}-id/`} className="rounded-xl border border-slate-200 bg-white p-4 font-bold text-forest hover:bg-white">{service.title} in {cityItem.name} <ArrowRight size={15} className="inline"/></Link>)}</div></div></section><RelatedServices currentSlug={service.slug}/>
  </main>;
}
