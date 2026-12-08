import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown, MapPin, Sparkles, Star, ShieldCheck, Building2, Image as ImageIcon, Instagram, Facebook } from "lucide-react";
import { proposedServices, serviceCities, siteConfig } from "@/lib/site";

const faqs = [
  { q: "Which Idaho cities and ZIP codes do you serve?", a: "The business is confirming its exact Idaho service radius. Include your city and ZIP code when requesting an estimate so availability can be checked before an appointment is discussed." },
  { q: "What carpet cleaning services are available?", a: "The service menu includes residential carpet cleaning, area rug cleaning, pet stain and odor treatment, carpet and fiber protector, tile and grout cleaning, natural stone cleaning, grout sealing, upholstery cleaning, hardwood floor cleaning, commercial carpet cleaning and leather cleaning. Confirm availability for your property and location when requesting an estimate." },
  { q: "Can carpet cleaning remove pet stains and odors?", a: "Pet stain and odor treatment is an available service category. Results depend on the carpet fibre, stain type, age and whether contamination has reached the backing or pad. Describe the issue and any previous treatment so the appropriate approach can be discussed." },
  { q: "Do you clean area rugs and upholstered furniture?", a: "Yes, area rug cleaning and upholstery cleaning are included in the service list. Cleaning methods depend on the fibre, construction, care instructions, colour stability and current condition of each item." },
  { q: "Do you offer commercial carpet cleaning?", a: "Commercial carpet cleaning is included in the confirmed services. Businesses should share the property type, city, approximate carpeted area, traffic levels and preferred timing so the scope and local availability can be reviewed." },
  { q: "How much does carpet cleaning cost in Idaho?", a: "Published prices have not yet been confirmed. An estimate may depend on the number and size of rooms, carpet condition, material, spots or odours, access and the location. Share these details to help the team assess the job." },
  { q: "How do I request a carpet cleaning estimate?", a: "Provide your name, phone number, city and ZIP code, the service you need and a short description of the property. The website form is still awaiting its live submission integration, so use the confirmed business contact method once it is published." },
  { q: "How long will carpets take to dry?", a: "Drying time varies with the carpet material, cleaning method, humidity, airflow and room conditions. A specific drying-time promise has not been confirmed; ask the technician what to expect for your carpet and property." },
];

const firstServices = proposedServices.slice(0, 4);
const moreServices = proposedServices.slice(4);

type ServiceItem = (typeof proposedServices)[number];
function ServiceCards({ items }: { items: readonly ServiceItem[] }) {
  return <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{items.map((service, index) => (
    <article key={service.slug} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-mint text-forest"><Sparkles size={22}/></div>
      <h3 className="text-lg font-extrabold leading-snug text-ink">{service.title}</h3>
      <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-600">{service.description}</p>
      <Link href={`/${service.slug}/`} className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-forest group-hover:gap-3">Explore service <ArrowRight size={16}/></Link>
    </article>
  ) )}</div>;
}

export default function HomePage() {
  return <main>
    <div className="bg-[#267f80] text-white">
      <div className="container-shell flex min-h-[54px] flex-wrap items-center justify-between gap-x-5 gap-y-2 py-2 text-xs sm:text-sm">
        <div className="flex items-center gap-4 text-white/90"><span className="font-black tracking-wide">IDAHO CARPET CARE</span><span className="hidden h-5 w-px bg-white/40 sm:block"/><span className="hidden sm:inline">Residential • Commercial • Carpet & Floor Care</span></div>
        <div className="flex items-center gap-3 sm:gap-5"><span className="font-semibold">Idaho carpet & floor-care estimates</span><span className="hidden h-5 w-px bg-white/40 md:block"/><a href="#estimate" className="font-extrabold text-white underline decoration-white/50 underline-offset-4">Request an Estimate</a></div>
      </div>
    </div>
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101313] text-white shadow-xl">
      <div className="container-shell grid min-h-[154px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-4 lg:grid-cols-[minmax(145px,245px)_1fr_auto] lg:gap-8">
        <Link href="/" aria-label="Idaho Carpet Care home" className="block min-w-0">
          <img src="/brand/Colorful%20Idaho%20Carpet%20Care%20Van%20Wrap.png" alt="Idaho Carpet Care full branded van artwork" className="h-auto max-h-[118px] w-full object-contain"/>
        </Link>
        <nav className="col-span-2 row-start-2 flex min-w-0 flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs font-bold text-white/90 sm:text-sm lg:col-span-1 lg:row-auto lg:gap-7">
          <a href="#" className="transition hover:text-[#55c4c2]">Home</a>
          <div className="group relative py-5">
            <a href="#services" className="inline-flex items-center gap-1.5 transition hover:text-[#55c4c2]">Services <ChevronDown size={15}/></a>
            <div className="invisible absolute left-1/2 top-full z-50 w-[min(820px,88vw)] -translate-x-1/2 translate-y-2 rounded-sm bg-white p-6 text-[#252a2a] opacity-0 shadow-2xl transition duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                {proposedServices.map(service=><Link key={service.slug} href={`/${service.slug}/`} className="rounded px-2 py-2 text-sm font-bold leading-6 hover:bg-[#eaf5f3] hover:text-[#176d6b]">{service.title}</Link>)}
              </div>
            </div>
          </div>
          <div className="group relative hidden py-5 sm:block">
            <a href="#service-areas" className="inline-flex items-center gap-1.5 transition hover:text-[#55c4c2]">Areas We Serve <ChevronDown size={15}/></a>
            <div className="invisible absolute left-1/2 top-full z-50 w-[min(900px,90vw)] -translate-x-1/2 translate-y-2 rounded-sm bg-white p-6 text-[#252a2a] opacity-0 shadow-2xl transition duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3"><div><p className="text-xs font-black uppercase tracking-widest text-[#267f80]">Idaho Carpet Care</p><p className="mt-1 text-lg font-black">Explore our service areas</p></div><a href="#service-areas" className="text-xs font-bold text-[#267f80]">All service areas →</a></div>
              <div className="grid gap-x-5 gap-y-2 sm:grid-cols-3 lg:grid-cols-4">
                {serviceCities.map(city=><Link key={city.slug} href={`/carpet-cleaning-${city.slug}-id/`} className="rounded px-2 py-2 text-sm font-bold hover:bg-[#eaf5f3] hover:text-[#176d6b]">{city.name}</Link>)}
              </div>
            </div>
          </div>
          <a href="#why-us" className="hidden transition hover:text-[#55c4c2] lg:inline">About Us</a>
          <a href="#estimate" className="hidden transition hover:text-[#55c4c2] xl:inline">Contact Us</a>
        </nav>
        <div className="flex flex-col items-stretch gap-2">
          <a href="#estimate" className="whitespace-nowrap rounded-md bg-[#267f80] px-5 py-3 text-center text-xs font-black tracking-wide transition hover:bg-[#31999a] sm:text-sm">BOOK NOW</a>
          <a href="#estimate" className="whitespace-nowrap rounded-md bg-[#267f80] px-5 py-3 text-center text-xs font-black tracking-wide transition hover:bg-[#31999a] sm:text-sm">FREE ESTIMATE</a>
        </div>
      </div>
    </header>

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

    {/* 2. Why Idaho Carpet Care / Service Standards */}
    <section className="section-space bg-white" id="recognition">
      <div className="container-shell">
        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="eyebrow text-forest">Carpet cleaning that looks beyond the surface</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-black text-ink sm:text-4xl">Carpet Cleaning Service in Idaho That Goes Beyond Surface Cleaning</h2>
            <p className="mt-5 leading-8 text-slate-600">Idaho Carpet Care offers carpet and floor-care services for homeowners and businesses looking for a cleaner, more comfortable space. Everyday foot traffic, spills, tracked-in soil and pet-related accidents can leave carpets looking tired and holding onto unwanted odours. A quick vacuum may remove loose debris, but different fibres, stains and levels of buildup can call for a more considered cleaning approach.</p>
            <p className="mt-4 leading-8 text-slate-600">Our service range includes residential and commercial carpet cleaning, area rug cleaning, pet stain and odor treatment, upholstery cleaning, tile and grout cleaning, natural stone care, grout sealing, hardwood floor cleaning, leather cleaning and carpet or fiber protection. The right service depends on the material, its condition and the concerns you want addressed. Share details about your property and Idaho location so the team can review the request, confirm current coverage and discuss an estimate.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#estimate" className="inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-6 py-3 font-extrabold text-white">Request an Estimate <ArrowRight size={17}/></a>
              <a href="#services" className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 px-6 py-3 font-bold text-ink">Explore Services</a>
            </div>
          </div>
          <div className="rounded-[26px] bg-sand p-7 sm:p-8">
            <p className="eyebrow text-forest">What to expect from a clear service process</p>
            <ul className="mt-5 space-y-4">
              {["Service options for residential and commercial properties","Care considerations for carpets, rugs and upholstered surfaces","Project details reviewed before an estimate is prepared","Location and ZIP code checked before scheduling","Cleaning approach discussed according to material and condition","Pet stain and odor concerns considered as part of the request","Hard-floor and grout services listed separately by surface type","Clear next steps for questions, estimates and appointment requests","Business credentials, reviews and customer claims published only when verified"].map(item=><li key={item} className="flex items-start gap-3 text-sm font-semibold leading-6 text-slate-700"><CheckCircle2 className="mt-0.5 shrink-0 text-forest" size={19}/><span>{item}</span></li>)}
            </ul>
            <p className="mt-6 border-t border-slate-200 pt-5 text-xs leading-6 text-slate-500">Customer reviews, awards, years in business, licences, insurance and guarantees will be displayed only after Idaho Carpet Care supplies verifiable details.</p>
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
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-mint text-forest"><Sparkles size={22}/></div>
            <h3 className="text-lg font-extrabold leading-snug text-ink">{service.title}</h3>
            <p className="mt-3 min-h-[96px] text-sm leading-6 text-slate-600">{service.description}</p>
            <Link href={`/${service.slug}/`} className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-forest group-hover:gap-3">Explore service <ArrowRight size={16}/></Link>
          </article>)}
        </div>
        <p className="mt-8 text-xs leading-6 text-slate-500">Service availability and suitability can depend on the property location, surface material and condition. Confirm the service details with Idaho Carpet Care before scheduling.</p>
      </div>
    </section>

    {/* 6. Customer Reviews / Local Reputation */}
    <section id="reviews" className="section-space bg-sand">
      <div className="container-shell">
        <div className="grid items-start gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="eyebrow text-forest">Customer feedback</p>
            <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Discover What Customers Value in a Carpet Cleaning Service</h2>
            <p className="mt-5 leading-8 text-slate-600">Choosing a carpet cleaner is about more than the equipment used. Homeowners and businesses often want clear communication, careful attention to their property, and a service plan that considers the carpet or surface being cleaned. They may also look for straightforward answers about the work, the estimate and what to expect before an appointment is arranged.</p>
            <p className="mt-4 leading-8 text-slate-600">Idaho Carpet Care is building this section around genuine customer feedback and verifiable local reputation. Once the official Google Business Profile or other review pages are confirmed, visitors will be able to follow the original source and read feedback directly. We will not display competitor reviews, invented testimonials, unverified star ratings or review totals.</p>
            <a href="#estimate" className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 font-bold text-white">Ask About Your Cleaning Project <ArrowRight size={17}/></a>
          </div>
          <div className="rounded-[26px] border border-slate-200 bg-white p-7 sm:p-8">
            <p className="eyebrow text-forest">Local reputation</p>
            <h3 className="mt-2 text-2xl font-black text-ink">Real feedback. Original sources.</h3>
            <div className="mt-6 rounded-2xl bg-sand p-6">
              <p className="font-extrabold text-ink">Verified customer reviews coming soon</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">The official Idaho Carpet Care review profile and permission to feature customer comments have not yet been supplied. Review excerpts, ratings and review counts will be added here only after they can be checked against the original public source.</p>
            </div>
            <p className="mt-5 text-xs leading-6 text-slate-500">No review score or review total is being claimed at this time. Competitor feedback is not used as Idaho Carpet Care customer feedback.</p>
          </div>
        </div>
      </div>
    </section>

    {/* 7. Social Media Strip */}
    <section className="bg-[#123d31] py-9 text-white"><div className="container-shell flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left"><div><p className="text-xs font-extrabold uppercase tracking-[.16em] text-[#ffc36f]">Stay connected</p><h2 className="mt-2 text-2xl font-black">Follow Idaho Carpet Care</h2><p className="mt-1 text-sm text-white/70">Follow links will be connected to Idaho Carpet Care’s official social profiles when those accounts are confirmed.</p></div><div className="flex gap-3"><span className="grid h-11 w-11 place-items-center rounded-full border border-white/20"><Facebook size={19}/></span><span className="grid h-11 w-11 place-items-center rounded-full border border-white/20"><Instagram size={19}/></span></div></div></section>

    {/* 8. Awards & Customer Recommendations */}
    <section className="section-space bg-sand"><div className="container-shell"><div className="mx-auto max-w-3xl text-center"><p className="eyebrow text-forest">Community recognition</p><h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Local trust built on evidence, not inflated claims.</h2><p className="mt-4 leading-7 text-slate-600">If Idaho Carpet Care has earned local awards or received customer recommendations, the original profiles and permission to publish will be checked before anything appears here. Recognition belonging to another company will never be reused.</p></div><div className="mt-8 grid gap-4 md:grid-cols-3"><div className="rounded-2xl border border-slate-200 bg-white p-6"><ShieldCheck className="text-forest" size={25}/><h3 className="mt-3 font-extrabold text-ink">Verified credentials</h3><p className="mt-2 text-sm leading-6 text-slate-600">Display only credentials that can be checked.</p></div><div className="rounded-2xl border border-slate-200 bg-white p-6"><Star className="text-forest" size={25}/><h3 className="mt-3 font-extrabold text-ink">Genuine recommendations</h3><p className="mt-2 text-sm leading-6 text-slate-600">Use real customer feedback with permission.</p></div><div className="rounded-2xl border border-slate-200 bg-white p-6"><MapPin className="text-forest" size={25}/><h3 className="mt-3 font-extrabold text-ink">Local proof</h3><p className="mt-2 text-sm leading-6 text-slate-600">Connect community claims to the original source.</p></div></div></div></section>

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

    {/* 10. Company Introduction */}
    <section className="section-space bg-sand"><div className="container-shell grid gap-10 lg:grid-cols-[.75fr_1.25fr]"><div><p className="eyebrow text-forest">About Idaho Carpet Care</p><h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">A practical approach to cleaner carpets and cared-for floors.</h2></div><div><p className="text-lg leading-8 text-slate-700">Idaho Carpet Care brings together residential and commercial carpet cleaning with care options for area rugs, upholstery, pet-related stains and odours, tile and grout, hardwood floors and carpet protection. This website is designed to help Idaho customers identify the right service, understand what details affect an estimate and check whether their location is covered.</p><p className="mt-4 leading-7 text-slate-600">The company’s background, team details, operating address, service radius and contact information will be published after the owner confirms them. This keeps the website accurate and avoids borrowing another cleaner’s history or credentials.</p><a href="#estimate" className="mt-6 inline-flex items-center gap-2 font-extrabold text-forest">Tell us what needs cleaning <ArrowRight size={16}/></a></div></div></section>

    {/* 11. Carpet & Floor-Care Results Gallery */}
    <section id="results" className="section-space bg-white">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-forest">Carpet, upholstery & floor-care projects</p>
          <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">See Carpet Cleaning and Floor-Care Results</h2>
          <p className="mt-4 leading-7 text-slate-600">A project gallery helps customers understand the types of surfaces and cleaning work a company handles. Idaho Carpet Care’s gallery will feature original project photos, with each image labelled by the service shown. Photos and customer permissions are still needed, so no stock images or another company’s results are presented as Idaho Carpet Care work.</p>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {[
            {title:"Carpet Cleaning Results",detail:"Residential and commercial carpet-care projects",kind:"Carpet projects"},
            {title:"Upholstery & Leather Care",detail:"Fabric and leather furniture-care projects",kind:"Upholstery projects"},
            {title:"Rug & Hard-Floor Care",detail:"Area rugs, tile, grout, stone and hardwood projects",kind:"Floor-care projects"}
          ].map(item=><article key={item.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex min-h-[210px] flex-col items-center justify-center bg-sand p-7 text-center"><ImageIcon className="text-forest" size={34}/><p className="mt-3 font-extrabold text-ink">{item.kind}</p><p className="mt-1 text-xs text-slate-500">Original project photos pending</p></div>
            <div className="p-6"><h3 className="font-extrabold text-ink">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{item.detail}</p></div>
          </article>)}
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-sand p-6 text-center sm:flex-row sm:text-left">
          <div><h3 className="font-extrabold text-ink">Want to discuss a cleaning project?</h3><p className="mt-1 text-sm leading-6 text-slate-600">Tell us about your carpet, rug, upholstery or floor-care needs.</p></div>
          <a href="#estimate" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest px-6 py-3 font-extrabold text-white">Request an Estimate <ArrowRight size={17}/></a>
        </div>
        <p className="mt-5 text-center text-xs leading-6 text-slate-500">Customer ratings, five-star claims, project counts and video links will be added only when Idaho Carpet Care provides verified review profiles and original media.</p>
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

    {/* 13. Five-Star Transformations */}
    <section className="section-space bg-white"><div className="container-shell"><div className="mx-auto max-w-3xl text-center"><p className="eyebrow text-forest">Before & after</p><h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Before-and-after carpet and floor-care projects.</h2><p className="mt-4 leading-7 text-slate-600">Each comparison will use matching before-and-after photos from the same job, shared with permission and without misleading edits. Original project images are still needed for this gallery.</p></div><div className="mt-8 grid gap-5 md:grid-cols-2"><div className="rounded-2xl border border-dashed border-slate-300 bg-sand p-8 text-center"><ImageIcon className="mx-auto text-forest" size={32}/><h3 className="mt-3 font-extrabold text-ink">Before photo</h3><p className="mt-1 text-sm text-slate-500">Awaiting authorized project image</p></div><div className="rounded-2xl border border-dashed border-slate-300 bg-sand p-8 text-center"><ImageIcon className="mx-auto text-forest" size={32}/><h3 className="mt-3 font-extrabold text-ink">After photo</h3><p className="mt-1 text-sm text-slate-500">Awaiting matching project image</p></div></div></div></section>

    {/* 14. Carpet Cleaner Near You / Service Areas Map */}
    <section id="service-areas" className="section-space bg-sand">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-forest">Areas we serve</p>
          <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Carpet Cleaner Near You Across Idaho</h2>
          <p className="mt-5 leading-8 text-slate-600">Idaho Carpet Care serves residential and commercial customers across the Idaho communities listed below. Whether you need carpet cleaning, area rug care, upholstery cleaning or other floor-care services, choose your city and contact us to discuss your property and cleaning needs.</p>
        </div>
        <div className="mt-10 rounded-[28px] border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div><h3 className="text-xl font-black text-ink">Our Idaho Service Areas</h3><p className="mt-1 text-sm text-slate-500">50 cities and communities</p></div>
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

    <section id="estimate" className="section-space bg-white"><div className="container-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow text-forest">Request an estimate</p><h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Get an estimate for your carpet or floor-cleaning project.</h2><p className="mt-4 leading-7 text-slate-600">Tell us which surfaces need attention, where the property is located and how we can reach you. The form is a design preview until a real submission destination is connected and tested; it does not currently send requests.</p><p className="mt-5 text-sm text-slate-500">Business phone, email and hours will be published after confirmation.</p></div><form className="rounded-[28px] border border-slate-200 bg-sand p-6 sm:p-9" action="#" method="get"><div className="grid gap-5 sm:grid-cols-2"><label className="text-sm font-bold text-ink">Your name<input required name="name" placeholder="Full name" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 font-normal"/></label><label className="text-sm font-bold text-ink">Phone number<input required name="phone" type="tel" placeholder="Phone number" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 font-normal"/></label><label className="text-sm font-bold text-ink">City / ZIP code<input required name="location" placeholder="City and ZIP code" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 font-normal"/></label><label className="text-sm font-bold text-ink">Service needed<select name="service" required defaultValue="" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 font-normal"><option value="" disabled>Select a service</option>{proposedServices.map(s=><option key={s.slug} value={s.slug}>{s.title}</option>)}</select></label></div><label className="mt-5 block text-sm font-bold text-ink">Project details<textarea name="details" rows={4} placeholder="Rooms, surfaces, stains, approximate size and preferred timing" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 font-normal"/></label><button type="button" disabled className="mt-6 w-full cursor-not-allowed rounded-full bg-forest px-6 py-4 font-extrabold text-white opacity-70">Estimate form integration pending</button><p className="mt-3 text-center text-xs text-slate-500">Preview only — submissions are not being sent.</p></form></div></section>

    <section className="bg-[#123d31] py-16 text-white"><div className="container-shell flex flex-col items-start justify-between gap-7 md:flex-row md:items-center"><div><p className="eyebrow text-[#ffc36f]">Ready to get started?</p><h2 className="mt-3 max-w-2xl text-3xl font-black sm:text-4xl">Start with your location and the surfaces you want cleaned.</h2></div><a href="#estimate" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f4a340] px-7 py-4 font-extrabold text-[#1b2b24]">Request an Estimate <ArrowRight size={18}/></a></div></section>

    <footer className="bg-[#0d261f] py-12 text-white"><div className="container-shell grid gap-10 sm:grid-cols-2 lg:grid-cols-4"><div className="sm:col-span-2"><img src="/brand/Colorful%20Idaho%20Carpet%20Care%20Van%20Wrap.png" alt="Idaho Carpet Care full van-wrap artwork" className="w-[260px] max-w-full object-contain"/><p className="mt-5 max-w-sm text-sm leading-7 text-white/60">Explore residential and commercial carpet cleaning and related floor-care services for Idaho properties.</p></div><div><p className="font-extrabold">Explore</p><div className="mt-4 flex flex-col gap-3 text-sm text-white/65"><a href="#services">Services</a><a href="#why-us">About Us</a><a href="#reviews">Reviews</a><a href="#service-areas">Areas We Serve</a><a href="#faqs">FAQs</a></div></div><div><p className="font-extrabold">Contact & estimates</p><div className="mt-4 flex flex-col gap-3 text-sm text-white/65"><a href="#estimate">Request an Estimate</a><span>Phone: awaiting confirmation</span><span>Email: awaiting confirmation</span><span>Hours: awaiting confirmation</span></div></div></div><div className="container-shell mt-10 border-t border-white/10 pt-6 text-xs text-white/40">© {new Date().getFullYear()} {siteConfig.name}. Service availability and business details are confirmed before booking.</div></footer>
  </main>;
}
