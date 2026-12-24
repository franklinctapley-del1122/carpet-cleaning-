import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, Droplets, Home, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import EstimateForm from "@/components/EstimateForm";

const problems = [
  ["Traffic lanes", "Soil and wear patterns in hallways, entrances and frequently used living areas."],
  ["Pet spots & odours", "Visible pet-related marks and odour concerns that may need assessment beyond the carpet surface."],
  ["Food & drink stains", "Spills and spots where the stain type, age and previous treatment affect the likely outcome."],
  ["Winter mud & tracked-in soil", "Dirt carried indoors from shoes, entryways and everyday household activity."],
];

const process = [
  ["Inspection", "Review carpet fibre, condition, visible spots and care instructions."],
  ["Pre-treatment", "Discuss suitable preparation for traffic lanes and identified spots."],
  ["Cleaning", "Use a method selected for the carpet and the agreed scope."],
  ["Spot treatment", "Give individual stains attention where the material and stain allow."],
  ["Drying guidance", "Explain expected drying considerations based on method, airflow and room conditions."],
];

const faqs = [
  ["How long does carpet take to dry?", "Drying time varies with the cleaning method, carpet fibre and construction, humidity, airflow and room temperature. Ask for an estimate based on your carpet and the process proposed."],
  ["Do I need to move furniture?", "Move small items and breakables before the appointment. Confirm with the provider which larger furniture items, if any, should be moved and whether furniture handling is included in the estimate."],
  ["Are the products safe for children and pets?", "Product suitability depends on the specific cleaning solution, its label directions and the carpet material. Ask which products will be used, what precautions are required and when children and pets can safely return to the area. Do not assume a product is automatically child- or pet-safe."],
  ["How often should I clean my carpets?", "There is no single schedule for every home. Household traffic, pets, children, carpet type, visible soil and manufacturer care guidance all matter. Follow the carpet maker's instructions and arrange cleaning when the carpet's condition calls for it."],
];

export default function MeridianResidentialLanding() {
  return (
    <main className="min-h-screen bg-white text-[#17364b]">
      <SiteHeader />
      <nav aria-label="Breadcrumb" className="border-b border-slate-100 bg-white">
        <div className="container-shell flex flex-wrap items-center gap-2 py-3 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#087da0]">Home</Link><span>/</span>
          <Link href="/services/" className="hover:text-[#087da0]">Services</Link><span>/</span>
          <Link href="/residential-carpet-cleaning/" className="hover:text-[#087da0]">Residential Carpet Cleaning</Link><span>/</span>
          <span className="font-semibold text-[#075b83]">Meridian, Idaho</span>
        </div>
      </nav>

      <section className="relative overflow-hidden bg-[#073b55] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(20,151,170,.34),transparent_34%),linear-gradient(115deg,#073b55_0%,#075b70_62%,#087f91_100%)]" />
        <div className="container-shell relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.04fr_.96fr] lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[.16em] text-cyan-100"><MapPin size={14}/> Meridian, Idaho · Residential carpet care</p>
            <h1 className="mt-6 max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.55rem]">Residential Carpet Cleaning in Meridian, Idaho</h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/85 sm:text-lg">Get help planning carpet care for bedrooms, living rooms, stairs and high-traffic areas. Share your ZIP code, carpet condition and the spots you want assessed to request a project-specific estimate.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#meridian-estimate" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f4b544] px-7 py-4 text-sm font-black text-[#17364b] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ffd06c]">Get Free Estimate <ArrowRight size={17}/></a>
              <a href="#cleaning-process" className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10">See Our Process</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-white/80">
              <span className="inline-flex items-center gap-2"><CheckCircle2 size={15} className="text-cyan-200"/> Project-specific estimate</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 size={15} className="text-cyan-200"/> Carpet-aware planning</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 size={15} className="text-cyan-200"/> Address availability check</span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] border border-white/15 bg-white/5"/>
            <img src="/brand/Residential%20Carpet%20Cleaning.webp" alt="Residential carpet cleaning service illustration" className="relative h-[290px] w-full rounded-[1.5rem] object-cover shadow-2xl sm:h-[390px]"/>
            <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-white/60 bg-white p-4 text-[#17364b] shadow-xl sm:left-8 sm:right-8">
              <p className="text-[10px] font-extrabold uppercase tracking-[.15em] text-[#07849a]">Start with the details</p>
              <p className="mt-1 text-sm font-bold">Rooms · carpet condition · ZIP code · stains or pet concerns</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-100 bg-[#f5fafb] py-6">
        <div className="container-shell grid gap-4 sm:grid-cols-3">
          {[["Material-aware planning","Carpet fibre and condition matter."],["Clear estimate factors","Room count, stains and access shape the scope."],["Local address check","ZIP codes 83642 and 83646 are useful starting points."]].map(([title,body])=><div key={title} className="flex items-start gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-[#07849a] shadow-sm"><CheckCircle2 size={19}/></span><div><h2 className="text-sm font-extrabold text-[#075b83]">{title}</h2><p className="mt-1 text-xs leading-5 text-slate-600">{body}</p></div></div>)}
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-shell">
          <div className="max-w-2xl"><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#07849a]">Everyday carpet concerns</p><h2 className="mt-3 text-3xl font-black tracking-tight text-[#06476c] sm:text-4xl">Carpet Problems We Solve in Meridian Homes</h2><p className="mt-4 text-sm leading-7 text-slate-600">Different stains and traffic patterns need different considerations. Describe what you see so the carpet and affected areas can be assessed before a cleaning method is selected.</p></div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map(([title,body],i)=><article key={title} className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#9dd4dd] hover:shadow-xl"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf7f8] text-lg font-black text-[#07849a]">0{i+1}</span><h3 className="mt-5 text-lg font-extrabold text-[#075b83]">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{body}</p></article>)}
          </div>
        </div>
      </section>

      <section id="cleaning-process" className="scroll-mt-24 bg-[#f2f8fa] py-16 sm:py-20">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center"><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#07849a]">A considered approach</p><h2 className="mt-3 text-3xl font-black text-[#06476c] sm:text-4xl">Our Carpet Cleaning Process</h2><p className="mt-4 text-sm leading-7 text-slate-600">A typical workflow, adjusted to the carpet material, condition and agreed service scope.</p></div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {process.map(([title,body],i)=><article key={title} className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><span className="text-3xl font-black text-[#b9dfe4]">0{i+1}</span><h3 className="mt-3 text-base font-extrabold text-[#075b83]">{title}</h3><p className="mt-2 text-xs leading-6 text-slate-600">{body}</p></article>)}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#07849a]">Local project gallery</p><h2 className="mt-3 text-3xl font-black text-[#06476c] sm:text-4xl">Recent Carpet Cleaning Jobs in Meridian</h2><p className="mt-4 text-sm leading-7 text-slate-600">We only want to publish genuine customer projects, with accurate locations and permission to use the photos. Verified Meridian before-and-after jobs have not yet been supplied for this page.</p></div>
          <div className="rounded-3xl border border-dashed border-[#9bcbd4] bg-[#f4fafb] p-8 sm:p-10"><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white text-[#07849a] shadow-sm"><Home size={25}/></div><h3 className="mt-5 text-center text-lg font-extrabold text-[#075b83]">Customer project photos coming soon</h3><p className="mx-auto mt-2 max-w-md text-center text-sm leading-7 text-slate-600">This gallery will feature real carpet condition photos, the Meridian area, the issue addressed and the documented result—with customer permission.</p></div>
        </div>
      </section>

      <section className="bg-[#073b55] py-16 text-white sm:py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-cyan-200">Estimate guidance</p><h2 className="mt-3 text-3xl font-black sm:text-4xl">Carpet Cleaning Cost in Meridian</h2><p className="mt-4 text-sm leading-7 text-white/80">The final price should be based on the property and agreed scope. We are not displaying a made-up per-room rate or starting price. Share your room count and carpet condition to request an accurate estimate.</p><a href="#meridian-estimate" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f4b544] px-6 py-3.5 text-sm font-black text-[#17364b]">Request a Price Estimate <ArrowRight size={16}/></a></div>
          <div className="grid gap-3 sm:grid-cols-2">{["Number and size of rooms","Carpet fibre and overall condition","Stain type, age and previous treatment","Stairs, hallways and traffic lanes","Furniture and access requirements","ZIP code and confirmed service availability"].map((item,i)=><div key={item} className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-4"><span className="text-sm font-black text-cyan-200">0{i+1}</span><p className="text-sm leading-6 text-white/85">{item}</p></div>)}</div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-2">
          <div><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#07849a]">A clear estimate experience</p><h2 className="mt-3 text-3xl font-black text-[#06476c] sm:text-4xl">Why Meridian Homeowners Choose Us</h2><p className="mt-4 text-sm leading-7 text-slate-600">A useful carpet-cleaning estimate should explain what is included and what depends on the carpet itself. Our page is designed to help you share the right details before discussing service scope and availability.</p></div>
          <div className="grid gap-3 sm:grid-cols-2">{[["Clear scope","Understand which rooms and areas are included."],["Carpet-specific considerations","Fibre, backing and care guidance inform the proposed approach."],["Transparent pricing factors","Room size, condition and stain history are considered."],["Address confirmation","Confirm the exact property before making appointment plans."]].map(([title,body])=><article key={title} className="rounded-2xl border border-slate-200 p-5"><h3 className="font-extrabold text-[#075b83]">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{body}</p></article>)}</div>
        </div>
      </section>

      <section className="bg-[#f2f8fa] py-16 sm:py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#07849a]">Local coverage context</p><h2 className="mt-3 text-3xl font-black text-[#06476c] sm:text-4xl">Areas We Cover in Meridian</h2><p className="mt-4 text-sm leading-7 text-slate-600">These neighborhood names and ZIP codes help identify the property location. They are not a guarantee that every street or subdivision is currently within the provider's service area; confirm the full address before booking.</p></div>
          <div><div className="grid gap-3 sm:grid-cols-2">{[["Old Town Meridian","Established downtown area"],["Ten Mile","Northwest Meridian area"],["Paramount","Meridian community"],["Tuscany","Meridian community"],["ZIP 83642","Meridian-area postal code"],["ZIP 83646","Meridian-area postal code"]].map(([name,desc])=><div key={name} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4"><MapPin size={18} className="shrink-0 text-[#07849a]"/><div><h3 className="text-sm font-extrabold text-[#075b83]">{name}</h3><p className="mt-1 text-xs text-slate-500">{desc}</p></div></div>)}</div><p className="mt-4 text-xs leading-6 text-slate-500">Share your complete address and ZIP code so current coverage can be checked.</p></div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-shell grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#07849a]">Customer feedback</p><h2 className="mt-3 text-3xl font-black text-[#06476c] sm:text-4xl">What Our Meridian Customers Say</h2><p className="mt-4 text-sm leading-7 text-slate-600">Customer feedback should be shown exactly as published and linked to its genuine source. No Meridian-specific review has been supplied for this page yet, so no testimonial or star rating is being invented.</p></div>
          <div className="rounded-2xl border border-dashed border-[#9bcbd4] bg-[#f4fafb] p-8"><div className="flex items-center gap-3"><Sparkles className="text-[#07849a]" size={22}/><h3 className="font-extrabold text-[#075b83]">Verified customer reviews</h3></div><p className="mt-3 text-sm leading-7 text-slate-600">This section is ready for genuine customer comments and a direct review-source link when they are available.</p></div>
        </div>
      </section>

      <section className="bg-[#f2f8fa] py-16 sm:py-20">
        <div className="container-shell max-w-4xl"><div className="text-center"><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#07849a]">Helpful answers</p><h2 className="mt-3 text-3xl font-black text-[#06476c] sm:text-4xl">Frequently Asked Questions</h2></div>
          <div className="mt-9 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6 sm:px-9">{faqs.map(([q,a])=><details key={q} className="py-5"><summary className="cursor-pointer text-sm font-extrabold text-[#075b83]">{q}</summary><p className="mt-3 text-sm leading-7 text-slate-600">{a}</p></details>)}</div>
        </div>
      </section>

      <section id="meridian-estimate" className="scroll-mt-24 bg-[#073b55] py-16 text-white sm:py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-cyan-200">Start your request</p><h2 className="mt-3 text-3xl font-black sm:text-4xl">Get Your Free Meridian Estimate</h2><p className="mt-4 text-sm leading-7 text-white/80">Enter your name, phone number and ZIP code. The details help the provider review your request and confirm whether the exact address can be served.</p><div className="mt-6 space-y-3 text-sm text-white/80"><p className="flex items-center gap-2"><MapPin size={16} className="text-cyan-200"/> Meridian, Idaho</p><p className="flex items-center gap-2"><Clock3 size={16} className="text-cyan-200"/> Appointment timing confirmed after enquiry</p></div></div>
          <div className="rounded-3xl bg-white p-5 text-[#17364b] shadow-2xl sm:p-8"><EstimateForm compact defaultLocation="Meridian, ID" defaultService="residential-carpet-cleaning"/></div>
        </div>
      </section>
    </main>
  );
}
