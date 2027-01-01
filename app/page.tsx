import type { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque } from "next/font/google";
import { proposedServices, serviceCities } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";
import EstimateForm from "@/components/EstimateForm";

const display = Bricolage_Grotesque({ subsets: ["latin"] });
const title = "Carpet Cleaning in Idaho for Homes & Businesses";
const description = "Idaho Carpet Care cleans carpets, rugs, upholstery and hard floors for Idaho homes and businesses. Compare services and request an estimate.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website" },
};

const surfaces = [
  ["Carpet in homes", "Fiber, soil level, traffic lanes", "Residential carpet cleaning", "residential-carpet-cleaning"],
  ["Carpet in businesses", "Square footage, carpet tiles, opening hours", "Commercial carpet cleaning", "commercial-carpet-cleaning"],
  ["Area rugs", "Fiber, dye stability, construction", "Area rug cleaning", "area-rug-cleaning"],
  ["Pet urine and odor", "Stain age, backing and pad contamination", "Pet stain and odor removal", "pet-stain-odor-removal"],
  ["Sofas and chairs", "Fabric, care label, colorfastness", "Upholstery cleaning", "upholstery-cleaning"],
  ["Leather furniture", "Leather type and finish", "Leather cleaning", "leather-cleaning"],
  ["Tile and grout", "Tile type, grout condition, old sealer", "Tile and grout cleaning", "tile-grout-cleaning"],
  ["Unsealed or worn grout", "Porosity and preparation", "Grout sealing", "grout-sealing"],
  ["Natural stone", "Stone type and finish", "Natural stone cleaning", "natural-stone-cleaning"],
  ["Hardwood", "Floor finish and maker guidance", "Hardwood floor cleaning", "hardwood-floor-cleaning"],
  ["Cleaned fibers", "Fiber type and maker guidance", "Carpet and fiber protector", "carpet-protection"],
];

const steps = [
  ["Describe the job", "Send your city, ZIP code, surfaces, room count and the stains or odors you want treated."],
  ["Confirm scope and price", "We check availability for your location and confirm what the estimate covers."],
  ["Prepare the space", "Remove small items and breakables, and point out problem spots and earlier spot treatments."],
  ["Clean and dry", "The method is matched to the material. Keep air moving and limit foot traffic until surfaces are dry."],
];

const faqs = [
  ["How often should carpets be professionally cleaned?", "A common guideline is every 12 to 18 months. Homes with pets, children or heavy traffic often need it sooner. Check your carpet warranty, which may set its own schedule."],
  ["How long does carpet take to dry?", "Drying time depends on the fiber, cleaning method, humidity and airflow. Fans, open interior doors and normal indoor heating help carpet dry faster."],
  ["Can cleaning remove pet urine odor?", "It depends on how deep the urine went. Odor on the surface fibers is easier to treat than urine that reached the backing, pad or subfloor."],
  ["How much does carpet cleaning cost in Idaho?", "The price depends on room count and size, carpet condition, material, stains, access and location. Request an estimate for a figure based on your property."],
  ["Should I vacuum before the appointment?", "Yes, vacuum if you can. Removing dry soil and pet hair first lets the cleaning work on what is bonded to the fibers."],
];

const h2 = `${display.className} text-3xl font-bold tracking-tight sm:text-4xl`;
const link = "font-semibold text-[#0b6e73] underline underline-offset-4";
const cta = "inline-block rounded-md bg-[#f4a340] px-6 py-4 font-bold text-[#10302d]";
const wrap = "container-shell py-16 sm:py-20";

export default function HomePage() {
  return <>
    <SiteHeader />
    <main className="bg-white text-[#10302d]">
      <section className="bg-[#10302d] text-white">
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2`}>
          <div>
            <h1 className={`${display.className} text-5xl font-extrabold leading-none tracking-tight sm:text-6xl`}>Carpet Cleaning in Idaho</h1>
            <p className="mt-6 text-lg leading-8 text-white/85">Idaho Carpet Care is a carpet and floor cleaning company serving Idaho homes and businesses since 1995. We clean carpets, area rugs, upholstery, leather, tile, stone and hardwood, and treat pet stains and odors.</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a href="#estimate" className={cta}>Request an estimate</a>
              <a href="#services" className="font-semibold underline underline-offset-4">Find your service</a>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-5 text-[#10302d] shadow-2xl sm:p-7">
            <p className="text-sm font-extrabold uppercase tracking-[0.12em] text-[#0b6e73]">Quick estimate request</p>
            <h2 className={`${display.className} mt-2 text-2xl font-bold tracking-tight sm:text-3xl`}>Tell us what needs cleaning.</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Share your contact details, location and service. We’ll follow up to discuss your project and confirm availability.</p>
            <div className="mt-5"><EstimateForm compact /></div>
          </div>
        </div>
      </section>

      <section id="services" className={wrap}>
        <h2 className={h2}>Which cleaning service does your surface need?</h2>
        <p className="mt-4 max-w-2xl leading-8">The right service depends on the material and the problem. Carpet, rugs, fabric, stone and wood react differently to moisture, heat and cleaning products.</p>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead><tr className="border-b-2 border-[#10302d]"><th className="py-3 pr-4">Surface or problem</th><th className="py-3 pr-4">What decides the method</th><th className="py-3">Service</th></tr></thead>
            <tbody>{surfaces.map(([surface, factor, name, slug]) => <tr key={slug} className="border-b border-slate-200 hover:bg-[#eaf5f3]">
              <th scope="row" className="py-4 pr-4">{surface}</th><td className="py-4 pr-4">{factor}</td><td className="py-4"><Link href={`/${slug}/`} className={link}>{name}</Link></td>
            </tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="bg-[#eaf5f3]">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
          <div>
            <h2 className={h2}>Why do Idaho carpets get dirty faster in some seasons?</h2>
            <p className="mt-5 leading-8">Winter brings snowmelt, mud and ice-melt residue through the door. Dry summers add fine dust, and wildfire smoke can leave odors in soft furnishings.</p>
            <p className="mt-4 leading-8">Gritty soil wears carpet fibers as people walk on it. Regular vacuuming removes loose dirt, while professional cleaning targets residue that vacuuming leaves behind.</p>
          </div>
          <div>
            <h2 className={h2}>How does a cleaning appointment work?</h2>
            <ol className="mt-5 list-decimal space-y-4 pl-5">{steps.map(([name, text]) => <li key={name} className="leading-7"><strong>{name}.</strong> {text}</li>)}</ol>
          </div>
        </div>
      </section>

      <section id="commercial-cleaning" className={wrap}>
        <h2 className={h2}>Do you clean carpets for Idaho businesses?</h2>
        <p className="mt-5 max-w-3xl leading-8">Yes. <Link href="/commercial-carpet-cleaning/" className={link}>Commercial carpet cleaning</Link> covers offices, retail spaces, managed properties and other business facilities. Share the carpeted square footage, traffic areas and the hours when cleaning would disrupt you least.</p>
      </section>

      <section id="service-areas" className="bg-[#10302d] text-white">
        <div className={wrap}>
          <h2 className={h2}>Where in Idaho do you clean carpets?</h2>
          <p className="mt-4 max-w-2xl leading-8 text-white/85">Choose your city for local service information. Availability is confirmed by ZIP code before an appointment is booked.</p>
          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5">{serviceCities.map(c => <li key={c.slug}><Link href={`/carpet-cleaning-${c.slug}-id/`} className="hover:underline">Carpet cleaning in {c.name}</Link></li>)}</ul>
        </div>
      </section>

      <section id="faqs" className={wrap}>
        <h2 className={h2}>Carpet cleaning questions</h2>
        <div className="mt-6 max-w-3xl">{faqs.map(([q, a]) => <details key={q} className="border-b border-slate-200 py-4"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 leading-7">{a}</p></details>)}</div>
      </section>

      <section id="estimate" className="bg-[#eaf5f3]">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[.8fr_1.2fr]`}>
          <div>
            <h2 className={h2}>Request a carpet cleaning estimate</h2>
            <p className="mt-4 leading-7">Tell us your city, the surfaces and the problem. We currently offer {proposedServices.length} carpet, upholstery and floor care services.</p>
          </div>
          <EstimateForm />
        </div>
      </section>
    </main>
  </>;
}
