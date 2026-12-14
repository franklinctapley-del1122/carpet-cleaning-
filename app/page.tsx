import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown, Sparkles, Star, Building2 } from "lucide-react";
import { proposedServices, serviceCities, siteConfig } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";
import EstimateForm from "@/components/EstimateForm";

export const metadata: Metadata = {
  title: "Carpet Cleaning in Idaho | Idaho Carpet Care Since 1995",
  description: "Idaho Carpet Care has served Idaho homes since 1995 with carpet, rug, upholstery and floor cleaning. Explore services and request an estimate.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Carpet Cleaning in Idaho",
    description: "Carpet and floor-care service information for Idaho homes and businesses. Check local availability and request an estimate.",
    url: "https://idahocarpetcare.com/",
    type: "website",
  },
};

const faqs = [
  { q: "Which Idaho cities and ZIP codes do you serve?", a: "The business is confirming its exact Idaho service radius. Include your city and ZIP code when requesting an estimate so availability can be checked before an appointment is discussed." },
  { q: "What carpet cleaning services are available?", a: "The service menu includes residential carpet cleaning, area rug cleaning, pet stain and odor treatment, carpet and fiber protector, tile and grout cleaning, natural stone cleaning, grout sealing, upholstery cleaning, hardwood floor cleaning, commercial carpet cleaning and leather cleaning. Confirm availability for your property and location when requesting an estimate." },
  { q: "Can carpet cleaning remove pet stains and odors?", a: "Pet stain and odor treatment is an available service category. Results depend on the carpet fibre, stain type, age and whether contamination has reached the backing or pad. Describe the issue and any previous treatment so the appropriate approach can be discussed." },
  { q: "Do you clean area rugs and upholstered furniture?", a: "Yes, area rug cleaning and upholstery cleaning are included in the service list. Cleaning methods depend on the fibre, construction, care instructions, colour stability and current condition of each item." },
  { q: "Do you offer commercial carpet cleaning?", a: "Commercial carpet cleaning is included in the confirmed services. Businesses should share the property type, city, approximate carpeted area, traffic levels and preferred timing so the scope and local availability can be reviewed." },
  { q: "How much does carpet cleaning cost in Idaho?", a: "Published prices have not yet been confirmed. An estimate may depend on the number and size of rooms, carpet condition, material, spots or odours, access and the location. Share these details to help the team assess the job." },
  { q: "How do I request a carpet cleaning estimate?", a: "Provide your name, phone number, city and ZIP code, the service you need and a short description of the property using the estimate form below." },
  { q: "How long will carpets take to dry?", a: "Drying time varies with the carpet material, cleaning method, humidity, airflow and room conditions. A specific drying-time promise has not been confirmed; ask the technician what to expect for your carpet and property." },
];

const firstServices = proposedServices.slice(0, 4);
const moreServices = proposedServices.slice(4);

type ServiceItem = (typeof proposedServices)[number];
function ServiceCards({ items }: { items: readonly ServiceItem[] }) {
  return <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{items.map((service, index) => (
    <article key={service.slug} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      {["residential-carpet-cleaning", "commercial-carpet-cleaning", "area-rug-cleaning", "carpet-protection", "grout-sealing", "leather-cleaning", "natural-stone-cleaning", "tile-grout-cleaning", "upholstery-cleaning"].includes(service.slug) ? <img src={service.slug === "residential-carpet-cleaning" ? "/brand/Residential%20Carpet%20Cleaning.webp" : service.slug === "commercial-carpet-cleaning" ? "/brand/Commercial%20Carpet%20Cleaning.webp" : service.slug === "area-rug-cleaning" ? "/brand/Area%20Rug%20Cleaning.webp" : service.slug === "carpet-protection" ? "/brand/Carpet%20%26%20Fiber%20Protector.webp" : service.slug === "grout-sealing" ? "/brand/Grout%20Sealing.webp" : service.slug === "leather-cleaning" ? "/brand/Leather%20Cleaning.webp" : service.slug === "natural-stone-cleaning" ? "/brand/Natural%20Stone%20Cleaning.webp" : service.slug === "tile-grout-cleaning" ? "/brand/Tile%20%26%20Grout%20Cleaning.webp" : "/brand/Upholstery%20Cleaning.webp"} alt={service.title + " by Idaho Carpet Care"} className="mb-5 h-48 w-full rounded-xl object-cover object-center"/> : <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-mint text-forest"><Sparkles size={22}/></div>}
      <h3 className="text-lg font-extrabold leading-snug text-ink">{service.title}</h3>
      <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-600">{service.description}</p>
      <Link href={`/${service.slug}/`} className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-forest group-hover:gap-3">Explore service <ArrowRight size={16}/></Link>
    </article>
  ) )}</div>;
}

export default function HomePage() {
  return <main>
    <SiteHeader />


    {/* 1. Homepage Hero */}
    <section className="hero-grid overflow-hidden text-white">
      <div className="container-shell grid min-h-[590px] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr]">
        <div className="max-w-[650px]"><p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.14em]"><Sparkles size={14} className="text-[#ffc36f]"/> Idaho Carpet Care</p>
          <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[62px]">Idaho Carpet Cleaning for Homes & Businesses</h1>
          <p className="mt-6 max-w-[650px] text-lg leading-8 text-white/85">Idaho Carpet Care provides carpet cleaning and floor-care services for homeowners and businesses looking to refresh the spaces they use every day. From everyday foot traffic and tracked-in dirt to spills, pet-related stains and lingering odors, carpets and soft surfaces can collect buildup that regular vacuuming may not fully address. Tell us about your property, the surfaces that need attention and your location so we can help identify the right service and confirm availability in your area.</p>
          <p className="mt-4 max-w-[650px] text-lg leading-8 text-white/85">Whether you need residential carpet cleaning, commercial carpet cleaning, area rug cleaning, upholstery care, pet stain and odor treatment, tile and grout cleaning, hardwood floor cleaning or carpet protection, start by sharing a few details about the job. Cleaning needs can vary by material, condition, soil level and the type of stain, so the right approach should be discussed for your specific space. Explore the services below, request an estimate and check whether your Idaho city or ZIP code is currently within the service area.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href="#estimate" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#f4a340] px-7 font-extrabold text-[#1b2b24]">Request an Estimate <ArrowRight size={18}/></a><a href="#services" className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/35 px-7 font-bold">Explore Cleaning Services</a></div>
          <p className="mt-6 text-sm text-white/70">Service availability, appointment details and estimate scope are confirmed for each location and project.</p>
        </div>
        <div className="rounded-[28px] bg-white/10 p-3 ring-1 ring-white/20"><img src="/brand/Colorful%20Idaho%20Carpet%20Care%20Van%20Wrap.png" alt="Idaho Carpet Care branded turquoise service van with Idaho scenery and team illustration" className="w-full rounded-2xl object-contain"/></div>
      </div>
    </section>


    {/* Local experience and service promise */}
    <section id="local-experience" className="section-space bg-sand">
      <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <p className="eyebrow text-forest">Serving Idaho families since 1995</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-black text-ink sm:text-4xl">Trusted Carpet &amp; Floor Cleaning for Idaho Homes</h2>
          <p className="mt-5 leading-8 text-slate-700">Idaho homes see every kind of everyday wear: soil tracked in after time outdoors, busy entryways, pet hair, drink spills and the traffic patterns that build up in family rooms and hallways. Those marks do not all respond to the same treatment. Carpet fibre, rug construction, upholstery fabric and hard-floor finishes each need the right care approach.</p>
          <p className="mt-4 leading-8 text-slate-700">Since 1995, Idaho Carpet Care has helped customers care for the surfaces they live and work on. Our service offering covers residential and commercial carpet cleaning, area rugs, upholstery and selected hard-floor surfaces. We serve customers across Idaho, including communities in the Magic Valley and Wood River Valley; share your city and ZIP code so current availability can be confirmed before an appointment is arranged.</p>
          <p className="mt-4 leading-8 text-slate-700">Whether you are refreshing a well-used living room, preparing a rental between guests or looking after a workplace, start with the surface and the problem you want addressed. We can review the details, explain the relevant service and help you request an estimate without promising a one-size-fits-all result.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/residential-carpet-cleaning/" className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-extrabold text-white">Residential carpet cleaning <ArrowRight size={16}/></Link>
            <Link href="/commercial-carpet-cleaning/" className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-extrabold text-ink">Commercial carpet cleaning <ArrowRight size={16}/></Link>
          </div>
        </div>
        <div className="rounded-[26px] bg-white p-7 shadow-sm sm:p-8">
          <p className="eyebrow text-forest">Cleaning for the surfaces you use every day</p>
          <h3 className="mt-3 text-2xl font-black text-ink">One home can need several kinds of care.</h3>
          <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-700">
            <li><strong className="text-ink">Carpeted rooms:</strong> Explore <Link className="font-bold text-forest underline" href="/residential-carpet-cleaning/">residential carpet cleaning</Link> for traffic lanes, tracked-in soil and everyday spills.</li>
            <li><strong className="text-ink">Rugs and soft furnishings:</strong> Learn about <Link className="font-bold text-forest underline" href="/area-rug-cleaning/">area rug cleaning</Link> and <Link className="font-bold text-forest underline" href="/upholstery-cleaning/">upholstery cleaning</Link>, where fibre and construction guide the method.</li>
            <li><strong className="text-ink">Pet-related concerns:</strong> Review <Link className="font-bold text-forest underline" href="/pet-stain-odor-removal/">pet stain and odor treatment</Link> and share how long the issue has been present.</li>
            <li><strong className="text-ink">Hard surfaces:</strong> Compare <Link className="font-bold text-forest underline" href="/tile-grout-cleaning/">tile and grout cleaning</Link> with <Link className="font-bold text-forest underline" href="/hardwood-floor-cleaning/">hardwood floor care</Link>.</li>
          </ul>
        </div>
      </div>
    </section>

    {/* 2. Why Idaho Carpet Care / Service Standards */}
    <section className="section-space bg-white" id="recognition">
      <div className="container-shell">
        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="eyebrow text-forest">Carpet cleaning that looks beyond the surface</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-black text-ink sm:text-4xl">Why Idaho Customers Keep Coming Back to Idaho Carpet Care</h2>
            <p className="mt-5 leading-8 text-slate-600">Choosing a cleaning company means inviting someone into your home or workplace. Customers deserve clear communication, careful work and a service plan that considers the actual surface—not a generic promise. Idaho Carpet Care combines long-standing local experience with professional cleaning knowledge and a practical approach to each enquiry.</p>
            <p className="mt-4 leading-8 text-slate-600">From a family home in the Magic Valley to a business property or vacation rental in the Wood River Valley, the details matter: what needs cleaning, which material is involved, how the area is used and what result is realistic. Our team can help you identify the relevant option—from <a href="/residential-carpet-cleaning/" className="font-bold text-forest underline">home carpet cleaning</a> and <a href="/commercial-carpet-cleaning/" className="font-bold text-forest underline">commercial carpet care</a> to <a href="/area-rug-cleaning/" className="font-bold text-forest underline">area rug cleaning</a> and <a href="/upholstery-cleaning/" className="font-bold text-forest underline">upholstery cleaning</a>—then review location and estimate details.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#estimate" className="inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-6 py-3 font-extrabold text-white">Request an Estimate <ArrowRight size={17}/></a>
              <a href="#services" className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 px-6 py-3 font-bold text-ink">Explore Services</a>
            </div>
          </div>
          <div className="rounded-[26px] bg-sand p-7 sm:p-8">
            <p className="eyebrow text-forest">Reasons customers choose our team</p>
            <ul className="mt-5 space-y-4">
              {["More than 30 years serving Idaho communities since 1995","IICRC-certified, trained and insured technicians","Cleaning products selected with household, child and pet considerations in mind","Flexible scheduling options throughout the year, including winter","Cleaning for homes, rental units, vacation properties and commercial spaces","Help with post-event and post-fair cleaning enquiries","Service recommendations based on surface type, fibre and condition"].map(item=><li key={item} className="flex items-start gap-3 text-sm font-semibold leading-6 text-slate-700"><CheckCircle2 className="mt-0.5 shrink-0 text-forest" size={19}/><span>{item}</span></li>)}
            </ul>
            <p className="mt-6 border-t border-slate-200 pt-5 text-xs leading-6 text-slate-500">Cleaning results vary by material and condition. We explain the service scope and confirm local availability before scheduling; no stain-removal or restoration result is guaranteed.</p>
          </div>
        </div>
      </div>
    </section>

    {/* 3. Our Services — Full service overview */}
    <section id="services" className="section-space bg-white">
      <div className="container-shell">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="eyebrow text-forest">Our Services</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-black text-ink sm:text-4xl">Carpet Cleaning and Floor Care Services Across Idaho</h2>
            <p className="mt-5 leading-8 text-slate-600">Idaho Carpet Care offers a range of cleaning services for homeowners and businesses looking to care for the surfaces they use every day. Carpets, area rugs, upholstered furniture, tile, grout, natural stone and hardwood each have different materials and care requirements. Choosing a service that matches the surface and its condition is an important first step toward planning the work.</p>
            <p className="mt-4 leading-8 text-slate-600">From everyday foot traffic and tracked-in soil to spills, pet-related stains and household buildup, cleaning needs can vary from one property to another. Share the type of surface, approximate size, visible concerns and your Idaho city or ZIP code. This helps the team understand the project, discuss an appropriate service and confirm whether your location is currently covered.</p>
            <p className="mt-4 leading-8 text-slate-600">Explore the service options below to learn more about residential and commercial carpet cleaning, rug and upholstery care, pet stain and odor treatment, hard-surface cleaning and protective treatments. Each dedicated service page provides more detail about the specific service and the information that can help when requesting an estimate.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#estimate" className="inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-6 py-3 font-extrabold text-white">Request an Estimate <ArrowRight size={17}/></a>
              <a href="#service-areas" className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 px-6 py-3 font-bold text-ink">Check Service Areas</a>
            </div>
          </div>
          <div className="overflow-hidden rounded-[26px] bg-sand p-3">
            <img src="/brand/Colorful%20Idaho%20Carpet%20Care%20Van%20Wrap.png" alt="Idaho Carpet Care branded service van" className="h-auto w-full rounded-[20px] object-contain"/>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-slate-200 pt-9 sm:flex-row sm:items-end">
          <div><p className="eyebrow text-forest">Cleaning options</p><h3 className="mt-3 text-2xl font-black text-ink sm:text-3xl">Explore Our Carpet, Rug and Floor Cleaning Services</h3></div>
          <p className="max-w-xl text-sm leading-7 text-slate-600">Select a service to see its dedicated page, understand the cleaning category and prepare the details needed for an estimate.</p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {proposedServices.map(service=><article key={service.slug} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
            {["residential-carpet-cleaning", "commercial-carpet-cleaning", "area-rug-cleaning", "carpet-protection", "grout-sealing", "leather-cleaning", "natural-stone-cleaning", "tile-grout-cleaning", "upholstery-cleaning"].includes(service.slug) ? <img src={service.slug === "residential-carpet-cleaning" ? "/brand/Residential%20Carpet%20Cleaning.webp" : service.slug === "commercial-carpet-cleaning" ? "/brand/Commercial%20Carpet%20Cleaning.webp" : service.slug === "area-rug-cleaning" ? "/brand/Area%20Rug%20Cleaning.webp" : service.slug === "carpet-protection" ? "/brand/Carpet%20%26%20Fiber%20Protector.webp" : service.slug === "grout-sealing" ? "/brand/Grout%20Sealing.webp" : service.slug === "leather-cleaning" ? "/brand/Leather%20Cleaning.webp" : service.slug === "natural-stone-cleaning" ? "/brand/Natural%20Stone%20Cleaning.webp" : service.slug === "tile-grout-cleaning" ? "/brand/Tile%20%26%20Grout%20Cleaning.webp" : "/brand/Upholstery%20Cleaning.webp"} alt={service.title + " by Idaho Carpet Care"} className="mb-5 h-48 w-full rounded-xl object-cover object-center"/> : <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-mint text-forest"><Sparkles size={22}/></div>}
            <h3 className="text-lg font-extrabold leading-snug text-ink">{service.title}</h3>
            <p className="mt-3 min-h-[96px] text-sm leading-6 text-slate-600">{service.description}</p>
            <Link href={`/${service.slug}/`} className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-forest group-hover:gap-3">Explore service <ArrowRight size={16}/></Link>
          </article>)}
        </div>
        <p className="mt-8 text-xs leading-6 text-slate-500">Service availability and suitability can depend on the property location, surface material and condition. Confirm the service details with Idaho Carpet Care before scheduling.</p>
      </div>
    </section>

    {/* 6. Planning a Cleaning Project */}
    <section id="project-planning" className="section-space bg-sand">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-forest">A clear project plan</p>
          <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">What to Expect When Planning a Carpet Cleaning</h2>
          <p className="mt-4 leading-7 text-slate-600">A useful estimate starts with understanding the surface, the condition of the material and the work you want completed. These steps help organize the information before a cleaning appointment is discussed.</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[{n:"01",t:"Describe the surface",d:"Identify whether the project involves wall-to-wall carpet, an area rug, upholstered furniture, tile, grout, stone or hardwood."},{n:"02",t:"Explain the concern",d:"Mention visible spots, pet-related accidents, odours, heavy-traffic areas, previous treatments and any delicate materials or care instructions."},{n:"03",t:"Share location and timing",d:"Provide the property city and ZIP code, approximate room or surface size and preferred timing so service availability and the project scope can be reviewed."}].map(item=><article key={item.n} className="rounded-2xl border border-slate-200 bg-white p-7"><p className="text-sm font-black tracking-widest text-forest">{item.n}</p><h3 className="mt-3 text-xl font-extrabold text-ink">{item.t}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{item.d}</p></article>)}
        </div>
      </div>
    </section>

    {/* 7. Helpful Carpet-Care Guidance */}
    <section className="bg-[#123d31] py-12 text-white">
      <div className="container-shell">
        <p className="text-xs font-extrabold uppercase tracking-[.16em] text-[#ffc36f]">Helpful preparation tips</p>
        <h2 className="mt-2 max-w-3xl text-2xl font-black sm:text-3xl">A Few Simple Steps Before Your Cleaning Appointment</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6"><h3 className="font-extrabold">Move small items</h3><p className="mt-2 text-sm leading-7 text-white/75">Where practical, remove lightweight objects and personal items from the areas being considered for cleaning. Confirm furniture-moving arrangements in advance.</p></div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6"><h3 className="font-extrabold">Point out problem areas</h3><p className="mt-2 text-sm leading-7 text-white/75">Identify spots, pet accidents, odours, loose seams or areas that have received previous cleaning treatments.</p></div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6"><h3 className="font-extrabold">Share material details</h3><p className="mt-2 text-sm leading-7 text-white/75">If available, share carpet or rug care labels and details about delicate fibres, dyes, finishes or manufacturer instructions.</p></div>
        </div>
      </div>
    </section>

    {/* 8. Cleaning Methods & Material Care */}
    <section className="section-space bg-sand">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-forest">Material-first care</p>
          <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Different Surfaces Need Different Cleaning Considerations</h2>
          <p className="mt-4 leading-7 text-slate-600">The right cleaning plan depends on the surface construction, fibre or finish, condition and manufacturer care guidance. These are general considerations, not claims about a specific cleaning result or method.</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[{t:"Carpet and rugs",d:"Fibre type, backing, colour stability, soil level and spot history can affect the cleaning approach."},{t:"Upholstery and leather",d:"Fabric composition, dye stability, care codes, finish and condition should be considered before treatment."},{t:"Tile, stone and hardwood",d:"Surface type, sealant, grout condition and finish determine which products and procedures may be suitable."}].map(item=><article key={item.t} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-extrabold text-ink">{item.t}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{item.d}</p></article>)}
        </div>
      </div>
    </section>

    {/* 9. Commercial Carpet Cleaning */}
    <section id="commercial-cleaning" className="section-space bg-white">
      <div className="container-shell">
        <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="eyebrow text-forest">Commercial carpet care</p>
            <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Commercial Carpet Cleaning for Idaho Businesses</h2>
            <p className="mt-5 leading-8 text-slate-600">Carpeted floors in commercial properties can experience steady foot traffic, tracked-in dirt, spills and everyday wear. A planned cleaning service can help businesses care for their carpeted areas and maintain a more presentable environment for employees, customers, visitors and guests. Idaho Carpet Care lists commercial carpet cleaning as part of its service range. If you manage an office, retail space or another business property, share the details of the building and the areas that need attention to discuss the right scope for your project.</p>
            <p className="mt-4 leading-8 text-slate-600">Every workplace is different. The size of the carpeted area, fibre type, level of use, visible spots, access arrangements and preferred cleaning window can all affect how a project is planned. Tell us your business type, Idaho city and ZIP code, approximate square footage and any scheduling requirements. The team can review the information, confirm whether your location is currently within its service area and discuss an estimate before an appointment is arranged.</p>
            <p className="mt-4 leading-8 text-slate-600">Whether you need attention for a reception area, individual offices, shared corridors or larger carpeted spaces, start with a clear description of the property. If your specific facility type is not listed, you can still ask about it; service suitability and availability will be confirmed for the individual project.</p>
            <a href="/commercial-carpet-cleaning/" className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 font-bold text-white">Explore Commercial Carpet Cleaning <ArrowRight size={17}/></a>
          </div>
          <div className="rounded-[26px] bg-sand p-7 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-mint text-forest"><Building2 size={25}/></div>
              <div><p className="eyebrow text-forest">Commercial properties</p><h3 className="text-xl font-black text-ink">Spaces we can discuss</h3></div>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Offices and office buildings","Retail stores and showrooms","Schools and educational facilities","Churches and community buildings","Hotels and hospitality spaces","Restaurants and dining areas","Medical and dental offices","Theaters and event venues","Daycare and childcare facilities","Senior living communities","Property management spaces","Other carpeted business premises"].map(item=><li key={item} className="flex items-start gap-2 text-sm leading-6 text-slate-700"><CheckCircle2 className="mt-0.5 shrink-0 text-forest" size={17}/><span>{item}</span></li>)}
            </ul>
            <p className="mt-6 border-t border-slate-200 pt-5 text-xs leading-6 text-slate-500">This list describes commercial property types to enquire about; it is not a guarantee that every facility or location can be serviced. Confirm scope and availability with Idaho Carpet Care.</p>
          </div>
        </div>
        <div className="mt-12 grid items-center gap-8 rounded-[26px] bg-[#123d31] p-7 text-white sm:p-9 lg:grid-cols-[1fr_auto]">
          <div><p className="eyebrow text-[#ffc36f]">Plan your workplace cleaning</p><h3 className="mt-2 text-2xl font-black sm:text-3xl">A cleaner workplace starts with a clear project plan.</h3><p className="mt-3 max-w-3xl text-sm leading-7 text-white/75">Share the property type, carpeted areas, approximate size, location and preferred timing. Ask about your commercial cleaning project and confirm local availability before scheduling.</p></div>
          <a href="#estimate" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#f4a340] px-6 py-3.5 font-extrabold text-[#1b2b24]">Request a Business Estimate <ArrowRight size={17}/></a>
        </div>
      </div>
    </section>

    {/* 10. Information That Helps Us Understand Your Project */}
    <section className="section-space bg-sand">
      <div className="container-shell grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
        <div><p className="eyebrow text-forest">Plan with the right details</p><h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Tell Us About the Space You Want Cleaned</h2></div>
        <div>
          <p className="text-lg leading-8 text-slate-700">Every cleaning enquiry is different. A small room, a large commercial carpeted area, a delicate rug and a hard-floor surface each require different project information. Providing a few details helps clarify what you need before an estimate is prepared.</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">{["Property type and city","ZIP code and preferred timing","Surface type and approximate size","Visible spots, odours or heavy-use areas","Material or manufacturer care instructions","Previous cleaning or spot-treatment history"].map(x=><li key={x} className="flex items-start gap-2 text-sm leading-6 text-slate-700"><CheckCircle2 className="mt-0.5 shrink-0 text-forest" size={18}/>{x}</li>)}</ul>
          <p className="mt-5 text-sm leading-7 text-slate-600">Idaho Carpet Care’s service menu covers carpet, rug, upholstery and selected hard-floor care categories. Specific business history, staff credentials and operating details should be confirmed directly rather than assumed.</p>
          <a href="#estimate" className="mt-6 inline-flex items-center gap-2 font-extrabold text-forest">Share your project details <ArrowRight size={16}/></a>
        </div>
      </div>
    </section>

    {/* 11. Surface & Service Guide */}
    <section id="results" className="section-space bg-white">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-forest">Carpet and floor-care guide</p>
          <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Explore the Surfaces Covered by Our Service Menu</h2>
          <p className="mt-4 leading-7 text-slate-600">Use this guide to identify the type of surface involved in your project. It is informational content, not a gallery of completed customer jobs or a guarantee of a particular result.</p>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {[{t:"Wall-to-wall carpet",d:"Common concerns include tracked-in soil, traffic lanes, spills and spots. Fibre and backing details help determine suitable care."},{t:"Area rugs and upholstery",d:"Construction, fibre, colour stability and manufacturer care instructions are important when considering a cleaning approach."},{t:"Hard floors and grout",d:"Tile, grout, natural stone and hardwood have different finishes and maintenance needs. Identify the exact surface before treatment."}].map(item=><article key={item.t} className="rounded-2xl border border-slate-200 bg-sand p-7"><div className="grid h-11 w-11 place-items-center rounded-xl bg-mint text-forest"><Sparkles size={21}/></div><h3 className="mt-4 font-extrabold text-ink">{item.t}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{item.d}</p></article>)}
        </div>
        <div className="mt-8 rounded-2xl bg-sand p-6 text-center"><h3 className="font-extrabold text-ink">Not sure which service fits?</h3><p className="mt-2 text-sm leading-6 text-slate-600">Describe the surface and the issue, and ask which service category may be appropriate.</p><a href="#estimate" className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 font-extrabold text-white">Discuss Your Project <ArrowRight size={17}/></a></div>
      </div>
    </section>

    {/* 12. Carpet Cleaning FAQs */}
    <section id="faqs" className="section-space bg-sand">
      <div className="container-shell grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
        <div>
          <p className="eyebrow text-forest">Questions & answers</p>
          <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Questions & Answers About Carpet Cleaning Services</h2>
          <p className="mt-4 leading-7 text-slate-600">Find straightforward answers to common questions about cleaning products, service options, estimates and carpet drying. Details can vary by material, property and cleaning method, so confirm the right information for your project before scheduling.</p>
          <div className="mt-7 rounded-2xl bg-white p-6">
            <h3 className="font-extrabold text-ink">Still have more questions?</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Share your question and a few details about the property, surface and location so the team can review your request.</p>
            <a href="#estimate" className="mt-4 inline-flex items-center gap-2 font-extrabold text-forest">Ask about your project <ArrowRight size={16}/></a>
          </div>
        </div>
        <div className="space-y-3">{faqs.map(f=><details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-[#b7d8c9]"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold text-ink">{f.q}<ChevronDown className="shrink-0 text-forest transition group-open:rotate-180" size={19}/></summary><p className="mt-4 pr-8 text-sm leading-7 text-slate-600">{f.a}</p></details>)}</div>
      </div>
    </section>

    {/* 13. Factors That Can Affect Cleaning Results */}
    <section className="section-space bg-white">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl text-center"><p className="eyebrow text-forest">Understanding cleaning results</p><h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">What Can Affect Carpet and Floor-Cleaning Results?</h2><p className="mt-4 leading-7 text-slate-600">Cleaning outcomes vary by material and condition. No single method can guarantee removal of every stain, odour or mark.</p></div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[{t:"Material and fibre",d:"Natural and synthetic fibres respond differently to moisture and cleaning products."},{t:"Age of the stain",d:"Older stains may have bonded with fibres or migrated into backing and underlay."},{t:"Previous treatments",d:"Household products or earlier cleaning attempts may affect residues and colour stability."},{t:"Surface condition",d:"Wear, fading, damage and existing finish condition can limit the result."}].map(item=><article key={item.t} className="rounded-2xl border border-slate-200 bg-sand p-6"><h3 className="font-extrabold text-ink">{item.t}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{item.d}</p></article>)}
        </div>
      </div>
    </section>

    {/* 14. Carpet Cleaner Near You / Service Areas Map */}
    <section id="service-areas" className="section-space bg-sand">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-forest">Areas we serve</p>
          <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Carpet Cleaner Near You Across Idaho</h2>
          <p className="mt-5 leading-8 text-slate-600">Browse the Idaho communities represented in our location directory. Service availability can vary by address, so share your city and ZIP code before making plans. Choose a location to explore relevant carpet-cleaning information and confirm whether the requested service is currently available.</p>
        </div>
        <div className="mt-10 rounded-[28px] border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div><h3 className="text-xl font-black text-ink">Our Idaho Service Areas</h3><p className="mt-1 text-sm text-slate-500">49 Idaho communities</p></div>
            <span className="text-sm font-bold text-forest">Idaho, USA</span>
          </div>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Boise City</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Meridian</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Nampa</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Idaho Falls</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Caldwell</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Pocatello</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Coeur d'Alene</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Twin Falls</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Post Falls</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Rexburg</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Lewiston</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Eagle</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Kuna</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Moscow</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Ammon</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Mountain Home</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Hayden</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Chubbuck</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Star</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Jerome</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Blackfoot</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Garden City</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Burley</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Rathdrum</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Middleton</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Hailey</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Sandpoint</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Payette</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Emmett</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Fruitland</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Rupert</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Weiser</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Preston</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Rigby</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Kimberly</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Shelley</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">American Falls</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Buhl</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Lincoln</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">McCall</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">St. Anthony</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Gooding</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Heyburn</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Ketchum</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Grangeville</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Hidden Springs</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Orofino</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Mountain Home AFB</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Salmon</li>
                <li className="rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-ink">Soda Springs</li>
          </ul>
          <div className="mt-8 rounded-2xl bg-[#eaf5f3] p-5">
            <h3 className="font-extrabold text-ink">Looking for carpet cleaning in your area?</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">Tell us your city, ZIP code and the type of cleaning you need. We can discuss your project and arrange the next step for your home or business.</p>
            <a href="#estimate" className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 font-extrabold text-white">Request an Estimate <ArrowRight size={16}/></a>
          </div>
        </div>
      </div>
    </section>

    <section id="estimate" className="section-space bg-white"><div className="container-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow text-forest">Request an estimate</p><h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Get an estimate for your carpet or floor-cleaning project.</h2><p className="mt-4 leading-7 text-slate-600">Tell us which surfaces need attention, where the property is located and how we can reach you. Your estimate request will be emailed to our team.</p><p className="mt-5 text-sm text-slate-500">Business phone, email and hours will be published after confirmation.</p></div><EstimateForm /></div></section>

    <section className="bg-[#123d31] py-16 text-white"><div className="container-shell flex flex-col items-start justify-between gap-7 md:flex-row md:items-center"><div><p className="eyebrow text-[#ffc36f]">Ready to get started?</p><h2 className="mt-3 max-w-2xl text-3xl font-black sm:text-4xl">Start with your location and the surfaces you want cleaned.</h2></div><a href="#estimate" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f4a340] px-7 py-4 font-extrabold text-[#1b2b24]">Request an Estimate <ArrowRight size={18}/></a></div></section>

    
  </main>;
}
