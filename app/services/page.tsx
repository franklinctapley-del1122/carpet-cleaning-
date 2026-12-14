import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { proposedServices, serviceCities, siteConfig } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
 title: "Carpet Cleaning Services in Idaho",
 description: "Explore Idaho Carpet Care services including residential and commercial carpet cleaning, area rugs, pet stain treatment, upholstery, tile, grout and floor care.",
 alternates: { canonical: "/services/" },
 openGraph: { title: "Carpet Cleaning Services in Idaho", description: "Explore carpet, rug, upholstery and floor-care services from Idaho Carpet Care.", url: "https://idahocarpetcare.com/services/", type: "website" }
};

export default function ServicesPage() {
 return <main className="min-h-screen bg-white"><SiteHeader/>
  <section className="hero-grid py-20 text-white sm:py-24"><div className="container-shell">
   <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.14em]"><Sparkles size={14}/> Idaho Carpet Care</p>
   <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight sm:text-6xl">Carpet Cleaning & Floor Care Services in Idaho</h1>
   <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85">Explore cleaning options for homes, offices and other properties. Each surface has its own material, construction and care requirements. Choose a service below, share the details of your project and confirm availability for your exact Idaho location.</p>
   <Link href="/#estimate" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f4a340] px-7 py-4 font-extrabold text-[#1b2b24]">Request an Estimate <ArrowRight size={18}/></Link>
  </div></section>
  <section className="section-space"><div className="container-shell"><div className="mx-auto max-w-3xl text-center"><p className="eyebrow text-forest">Our services</p><h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Find the service that matches your surface</h2><p className="mt-4 leading-7 text-slate-600">Review the service descriptions to understand what information may be needed before an estimate is prepared.</p></div>
   <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{proposedServices.map(service=><article key={service.slug} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">{["residential-carpet-cleaning", "commercial-carpet-cleaning", "area-rug-cleaning", "carpet-protection", "grout-sealing", "leather-cleaning", "natural-stone-cleaning", "tile-grout-cleaning", "upholstery-cleaning"].includes(service.slug) ? <img src={service.slug === "residential-carpet-cleaning" ? "/brand/Residential%20Carpet%20Cleaning.webp" : service.slug === "commercial-carpet-cleaning" ? "/brand/Commercial%20Carpet%20Cleaning.webp" : service.slug === "area-rug-cleaning" ? "/brand/Area%20Rug%20Cleaning.webp" : service.slug === "carpet-protection" ? "/brand/Carpet%20%26%20Fiber%20Protector.webp" : service.slug === "grout-sealing" ? "/brand/Grout%20Sealing.webp" : service.slug === "leather-cleaning" ? "/brand/Leather%20Cleaning.webp" : service.slug === "natural-stone-cleaning" ? "/brand/Natural%20Stone%20Cleaning.webp" : service.slug === "tile-grout-cleaning" ? "/brand/Tile%20%26%20Grout%20Cleaning.webp" : "/brand/Upholstery%20Cleaning.webp"} alt={service.title + " by Idaho Carpet Care"} className="mb-5 h-48 w-full rounded-xl object-cover object-center"/> : <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-mint text-forest"><Sparkles size={22}/></div>}<h3 className="text-lg font-extrabold text-ink">{service.title}</h3><p className="mt-3 min-h-[100px] text-sm leading-6 text-slate-600">{service.description}</p><Link href={`/${service.slug}/`} className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-forest">View service details <ArrowRight size={16}/></Link></article>)}</div>
  </div></section>
  <section className="section-space bg-sand"><div className="container-shell grid items-center gap-8 lg:grid-cols-2"><div><p className="eyebrow text-forest">Service locations</p><h2 className="mt-3 text-3xl font-black text-ink">Check carpet cleaning service areas in Idaho</h2><p className="mt-4 leading-7 text-slate-600">Browse city information and provide your ZIP code when requesting an estimate. A city page is informational and does not guarantee that every address is currently covered.</p></div><div className="rounded-3xl bg-white p-7"><p className="font-extrabold text-ink">Need help choosing?</p><p className="mt-2 text-sm leading-6 text-slate-600">Tell us the surface, approximate size, condition and location so the requested service can be reviewed.</p><Link href="/service-areas/" className="mt-5 inline-flex items-center gap-2 font-extrabold text-forest">Browse service areas <ArrowRight size={16}/></Link></div></div></section>
  <footer className="bg-[#0d261f] py-8 text-white"><div className="container-shell flex flex-col justify-between gap-3 text-sm sm:flex-row"><span>© {new Date().getFullYear()} {siteConfig.name}</span><Link href="/" className="font-bold text-[#ffc36f]">Back to homepage</Link></div></footer>
 </main>;
}
