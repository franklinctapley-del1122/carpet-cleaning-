import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import EstimateForm from "@/components/EstimateForm";

const process = [
  ["Inspect", "Identify the tile surface, grout condition, soil level and any areas needing special attention."],
  ["Loosen soil", "Discuss a cleaning solution and preparation method suitable for the material and finish."],
  ["Rinse and extract", "Remove loosened soil and cleaning solution using a process appropriate for the floor and site."],
  ["Review sealing", "Where requested and suitable, discuss grout sealing after the surface has been properly prepared."],
];

const faqs = [
  ["Can all tile floors be cleaned with the same products?", "No. Ceramic, porcelain, natural stone and specialty finishes can have different care requirements. The tile, grout and finish should be identified before a product or method is selected."],
  ["Does tile and grout cleaning repair cracked grout?", "No. Cleaning does not replace grout repair, regrouting or tile repairs. Point out cracks, missing grout or loose tiles so the work needed can be clarified before an estimate."],
  ["Is grout sealing included with tile cleaning?", "Grout sealing is a separate consideration. Whether it is suitable depends on grout type, condition, existing treatments and product instructions. Ask for it to be listed clearly in the proposed scope."],
  ["Can old grout stains always be removed?", "No particular result can be guaranteed. Outcomes depend on the grout material, stain source, age, previous cleaners, sealer and whether the grout is permanently discoloured or damaged."],
  ["How should I prepare my tile floors?", "Remove small items and loose floor mats, and make the area accessible. Tell the provider about delicate surfaces, damaged grout, loose tiles and any cleaning products previously used."],
  ["Do you serve every address in Meridian?", "A city page does not guarantee coverage at every property. Share the full ZIP code and address details so the provider can confirm current availability before an appointment is arranged."],
];

const tileTypes = ["Ceramic tile", "Porcelain tile", "Selected natural stone (assessment required)", "Textured and matte-finish tile"];
const groutTypes = ["Sanded cementitious grout", "Unsanded cementitious grout", "Epoxy grout (suitability check)", "Previously sealed grout"];
const areas = ["Kitchen and dining floors", "Bathroom floors", "Entryways and mudrooms", "Hallways and other tiled spaces"];

export default function TileGroutMeridianLanding() {
  return (
    <main className="min-h-screen bg-white text-[#17364b]">
      <SiteHeader />
      <nav aria-label="Breadcrumb" className="border-b border-slate-100">
        <div className="container-shell flex flex-wrap gap-2 py-3 text-[11px] font-semibold text-slate-500">
          <Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/services/">Services</Link><span aria-hidden="true">›</span><Link href="/tile-grout-cleaning/">Tile &amp; Grout Cleaning</Link><span aria-hidden="true">›</span><span className="text-[#075b83]">Meridian, Idaho</span>
        </div>
      </nav>

      <section className="overflow-hidden bg-[#087f83]">
        <div className="container-shell grid min-h-[500px] items-center gap-9 py-12 text-white lg:grid-cols-[1.05fr_.95fr] lg:py-16">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-teal-100">Idaho Carpet Care · Meridian, Idaho</p>
            <h1 className="mt-4 max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Tile and Grout Cleaning in Meridian, Idaho</h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/90">Bring a cleaner look to the hard surfaces you use every day. Tell us about your tile, grout and problem areas to request an estimate for your Meridian home.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#tile-estimate" className="inline-flex items-center gap-2 rounded-full bg-[#f28c28] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#df7715]">Request an Estimate <ArrowRight size={17}/></Link>
              <Link href="#our-process" className="inline-flex items-center rounded-full border border-white/70 px-6 py-3.5 text-sm font-extrabold text-white hover:bg-white/10">Our Process</Link>
            </div>
            <p className="mt-5 text-xs text-white/75">Service scope and address availability are confirmed before scheduling.</p>
          </div>
          <div className="relative">
            <img src="/brand/Tile%20%26%20Grout%20Cleaning.webp" alt="Tile and grout cleaning service example" className="h-[300px] w-full rounded-2xl object-cover shadow-2xl sm:h-[390px]"/>
            <div className="absolute -bottom-4 left-4 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-[#075b83] shadow-lg sm:left-8">Tile surface · Grout lines · Floor care</div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-100 bg-white py-7">
        <div className="container-shell grid gap-5 sm:grid-cols-3">
          {[["Surface-aware care","Tile, finish and grout condition considered."],["Clear project scope","Discuss the areas and concerns before work."],["Address confirmation","Check ZIP code and current service availability."]].map(([title,body])=><div key={title} className="flex gap-3"><CheckCircle2 className="mt-1 shrink-0 text-[#07849a]" size={20}/><div><h2 className="text-sm font-extrabold text-[#075b83]">{title}</h2><p className="mt-1 text-xs leading-5 text-slate-500">{body}</p></div></div>)}
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-shell grid items-center gap-10 lg:grid-cols-2">
          <div><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#07849a]">Professional floor care</p><h2 className="mt-3 text-3xl font-black text-[#06476c] sm:text-4xl">Cleaning Your Tile and Grout</h2><p className="mt-5 text-sm leading-8 text-slate-600">Tile can hold up well to daily life, but grout lines and textured surfaces may collect soil that routine mopping does not fully remove. The right cleaning approach starts with identifying the tile material and the condition of the grout.</p><p className="mt-4 text-sm leading-8 text-slate-600">We can review the areas you want cleaned, discuss visible buildup and explain the proposed scope before work begins. The method should be appropriate for the surface—not a one-size-fits-all treatment.</p><ul className="mt-6 space-y-3">{["Assessment of tile type, grout condition and problem areas","Cleaning plan suited to the surface and agreed scope"].map(x=><li key={x} className="flex gap-3 text-sm font-semibold text-slate-700"><CheckCircle2 size={18} className="shrink-0 text-[#07849a]"/>{x}</li>)}</ul></div>
          <img src="/brand/Tile%20%26%20Grout%20Cleaning.webp" alt="Tile flooring and grout surface" className="h-[300px] w-full rounded-2xl object-cover sm:h-[410px]"/>
        </div>
      </section>

      <section className="bg-[#f2f8fa] py-16 sm:py-20">
        <div className="container-shell grid items-center gap-10 lg:grid-cols-2">
          <img src="/brand/Grout%20Sealing.webp" alt="Grout sealing service example" className="h-[290px] w-full rounded-2xl object-cover sm:h-[390px]"/>
          <div><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#07849a]">Optional surface protection</p><h2 className="mt-3 text-3xl font-black text-[#06476c] sm:text-4xl">Sealing Your Grout</h2><p className="mt-5 text-sm leading-8 text-slate-600">Grout sealer may help reduce how quickly some spills and everyday soil are absorbed. Whether sealing is suitable depends on grout type, surface condition, previous treatments and the manufacturer's recommendations.</p><p className="mt-4 text-sm leading-8 text-slate-600">Before recommending a sealer, the surface should be checked and prepared as required. We will explain whether sealing is included in the proposed work or should be considered as a separate service.</p><ul className="mt-6 space-y-3">{["Check grout condition and suitability before sealing","Explain care guidance and any product-specific limitations"].map(x=><li key={x} className="flex gap-3 text-sm font-semibold text-slate-700"><CheckCircle2 size={18} className="shrink-0 text-[#07849a]"/>{x}</li>)}</ul></div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl text-center"><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#07849a]">A practical approach</p><h2 className="mt-3 text-3xl font-black text-[#06476c] sm:text-4xl">Give Your Tile Floors a Fresh Start</h2><p className="mt-4 text-sm leading-7 text-slate-600">Every floor has its own combination of tile material, grout, texture and use. A quick assessment helps identify what needs attention. We will discuss the areas you want cleaned, any previous treatments and the result you hope to achieve. Some stains, discoloration or damaged grout may not be fully reversible.</p></div>
          <div className="mt-9 grid gap-5 md:grid-cols-2">
            <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><img src="/brand/Tile%20%26%20Grout%20Cleaning.webp" alt="Illustrative tile and grout cleaning image" className="h-56 w-full object-cover"/><div className="p-5"><h3 className="font-extrabold text-[#075b83]">Tile surface assessment</h3><p className="mt-2 text-sm leading-7 text-slate-600">Review the tile material, finish, soil buildup and areas that need attention.</p><span className="text-xs font-semibold text-slate-400">Illustrative service image, not a before-and-after result.</span></div></article>
            <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><img src="/brand/Grout%20Sealing.webp" alt="Illustrative grout sealing image" className="h-56 w-full object-cover"/><div className="p-5"><h3 className="font-extrabold text-[#075b83]">Grout care options</h3><p className="mt-2 text-sm leading-7 text-slate-600">Discuss cleaning, sealing suitability and any separate repair needs.</p><span className="text-xs font-semibold text-slate-400">Illustrative service image, not a before-and-after result.</span></div></article>
          </div>
          <p className="mt-5 text-center text-xs text-slate-500">Actual before-and-after project photographs can be added when genuine images and permission are available.</p>
        </div>
      </section>

      <section id="our-process" className="bg-[#073b55] py-16 text-white sm:py-20">
        <div className="container-shell"><div className="mx-auto max-w-2xl text-center"><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-cyan-200">What to expect</p><h2 className="mt-3 text-3xl font-black sm:text-4xl">Our Tile and Grout Cleaning Process</h2><p className="mt-4 text-sm leading-7 text-white/75">Four key stages help keep the work clear and focused on the condition of your tile and grout.</p></div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{process.map(([title,body],i)=><article key={title} className="rounded-2xl border border-white/15 bg-white/5 p-6"><span className="text-3xl font-black text-cyan-200">0{i+1}</span><h3 className="mt-4 text-lg font-extrabold text-white">{title}</h3><p className="mt-2 text-sm leading-7 text-white/75">{body}</p></article>)}</div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-shell grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#07849a]">Material considerations</p><h2 className="mt-3 text-3xl font-black text-[#06476c] sm:text-4xl">Tile, Grout and Areas We Clean</h2><p className="mt-4 text-sm leading-7 text-slate-600">Service suitability depends on the specific material, installation and condition. Confirm the surface when requesting an estimate.</p></div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[["Tile Types",tileTypes],["Grout Types",groutTypes],["Areas We Clean",areas]].map(([heading,items])=><article key={heading as string} className="rounded-2xl border border-slate-200 bg-white p-5"><h3 className="font-extrabold text-[#075b83]">{heading as string}</h3><ul className="mt-4 space-y-3">{(items as string[]).map(item=><li key={item} className="flex gap-2 text-sm leading-6 text-slate-600"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#07849a]"/>{item}</li>)}</ul></article>)}
          </div>
        </div>
      </section>

      <section className="bg-[#f2f8fa] py-16 sm:py-20">
        <div className="container-shell"><div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#07849a]">More floor and fabric care</p><h2 className="mt-3 text-3xl font-black text-[#06476c]">Related Services</h2><p className="mt-2 text-sm text-slate-600">Explore other options; availability should be confirmed for your address.</p></div></div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[["Grout Sealing","/grout-sealing/"],["Natural Stone Cleaning","/natural-stone-cleaning/"],["Hardwood Floor Cleaning","/hardwood-floor-cleaning/"],["Upholstery Cleaning","/upholstery-cleaning/"]].map(([name,url])=><Link key={url} href={url} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 text-sm font-extrabold text-[#075b83] transition hover:border-[#07849a] hover:bg-[#f8fcfc]">{name}<ArrowRight size={16}/></Link>)}</div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-shell max-w-4xl"><div className="text-center"><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#07849a]">Helpful answers</p><h2 className="mt-3 text-3xl font-black text-[#06476c] sm:text-4xl">Tile and Grout Cleaning FAQs</h2></div><div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6 sm:px-9">{faqs.map(([q,a])=><details key={q} className="py-5"><summary className="cursor-pointer text-sm font-extrabold text-[#075b83]">{q}</summary><p className="mt-3 text-sm leading-7 text-slate-600">{a}</p></details>)}</div></div>
      </section>

      <section id="tile-estimate" className="scroll-mt-24 bg-[#073b55] py-16 text-white sm:py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-cyan-200">Start your request</p><h2 className="mt-3 text-3xl font-black sm:text-4xl">Request a Tile and Grout Cleaning Estimate</h2><p className="mt-4 text-sm leading-7 text-white/80">Tell us where the property is in Meridian and which tiled areas need attention. Add your contact details and project notes so the provider can follow up to discuss the next step.</p><ul className="mt-6 space-y-3 text-sm text-white/85"><li className="flex gap-2"><CheckCircle2 size={17} className="text-cyan-200"/> Share the ZIP code and type of tile</li><li className="flex gap-2"><CheckCircle2 size={17} className="text-cyan-200"/> Mention grout staining, buildup or sealing questions</li></ul><p className="mt-6 flex items-center gap-2 text-sm text-white/75"><MapPin size={17} className="text-cyan-200"/> Meridian, Idaho · Confirm exact address availability</p></div>
          <div className="rounded-3xl bg-white p-5 text-[#17364b] shadow-2xl sm:p-8"><h3 className="mb-4 text-xl font-black text-[#075b83]">Get Your Estimate</h3><EstimateForm compact defaultLocation="Meridian, ID" defaultService="tile-grout-cleaning"/></div>
        </div>
      </section>
      <section className="bg-[#f2f8fa] py-7"><div className="container-shell flex flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left"><div><h2 className="text-lg font-extrabold text-[#075b83]">Have questions about your tile or grout?</h2><p className="mt-1 text-sm text-slate-600">Share the surface details and ask about the right next step.</p></div><Link href="#tile-estimate" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f28c28] px-6 py-3 text-sm font-extrabold text-white">Request an Estimate <ArrowRight size={16}/></Link></div></section>
    </main>
  );
}
