import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { proposedServices, siteConfig } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
 title: "Carpet Cleaning Services in Idaho | Idaho Carpet Care",
 description: "Explore residential and commercial carpet cleaning, area rug care, pet stain treatment, upholstery, tile, grout and floor cleaning services in Idaho.",
 alternates: { canonical: "/services/" },
 openGraph: {
  title: "Carpet Cleaning Services in Idaho | Idaho Carpet Care",
  description: "Compare carpet, rug, upholstery and hard-surface cleaning services from Idaho Carpet Care.",
  url: "https://idahocarpetcare.com/services/",
  type: "website"
 }
};

const serviceImages: Record<string, string> = {
 "residential-carpet-cleaning": "/brand/Residential%20Carpet%20Cleaning.webp",
 "area-rug-cleaning": "/brand/Area%20Rug%20Cleaning.webp",
 "carpet-protection": "/brand/Carpet%20%26%20Fiber%20Protector.webp",
 "tile-grout-cleaning": "/brand/Tile%20%26%20Grout%20Cleaning.webp",
 "natural-stone-cleaning": "/brand/Natural%20Stone%20Cleaning.webp",
 "grout-sealing": "/brand/Grout%20Sealing.webp",
 "upholstery-cleaning": "/brand/Upholstery%20Cleaning.webp",
 "commercial-carpet-cleaning": "/brand/Commercial%20Carpet%20Cleaning.webp",
 "leather-cleaning": "/brand/Leather%20Cleaning.webp"
};

export default function ServicesPage() {
 return <main className="min-h-screen bg-white"><SiteHeader/>
  <section className="hero-grid py-20 text-white sm:py-24"><div className="container-shell">
   <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.14em]"><Sparkles size={14} aria-hidden="true"/> Idaho Carpet Care</p>
   <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight sm:text-6xl">Carpet Cleaning & Floor Care Services in Idaho</h1>
   <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85">Explore cleaning options for homes, offices and other properties. Each surface has its own material, construction and care requirements. Choose a service below, share your project details and confirm availability for your Idaho address.</p>
   <Link href="/#estimate" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f4a340] px-7 py-4 font-extrabold text-[#1b2b24]">Request an Estimate <ArrowRight size={18} aria-hidden="true"/></Link>
  </div></section>

  <section className="section-space"><div className="container-shell">
   <div className="mx-auto max-w-3xl text-center"><p className="eyebrow text-forest">Our services</p><h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Explore carpet, rug and floor cleaning options</h2><p className="mt-4 leading-7 text-slate-600">Choose the surface or cleaning concern that best matches your project. Each service page explains the details that help us review the right approach and local availability.</p></div>
   <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {proposedServices.map(service=><article key={service.slug} className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
     {serviceImages[service.slug] ? <div className="grid h-52 place-items-center bg-[#f4f7f5] p-3"><img src={serviceImages[service.slug]} alt={service.title + " service by Idaho Carpet Care"} loading="lazy" decoding="async" className="h-full w-full object-contain object-center"/></div> : <div className="grid h-52 place-items-center bg-gradient-to-br from-[#103d32] to-[#1c6656] text-white"><div className="text-center"><Sparkles size={30} className="mx-auto mb-2 text-[#ffc36f]" aria-hidden="true"/><span className="text-sm font-bold tracking-wide">Idaho Carpet Care</span></div></div>}
     <div className="flex flex-1 flex-col p-6"><h3 className="text-lg font-extrabold text-ink">{service.title}</h3><p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{service.description}</p><Link href={`/${service.slug}/`} aria-label={`View ${service.title} service details`} className="mt-6 inline-flex items-center gap-2 self-start text-sm font-extrabold text-forest hover:text-[#b66b13]">Explore {service.title} <ArrowRight size={16} aria-hidden="true"/></Link></div>
    </article>)}
   </div>
  </div></section>

  <section className="section-space bg-sand"><div className="container-shell grid items-center gap-8 lg:grid-cols-2"><div><p className="eyebrow text-forest">Service locations</p><h2 className="mt-3 text-3xl font-black text-ink">Check carpet cleaning service areas in Idaho</h2><p className="mt-4 leading-7 text-slate-600">Browse city information and provide your ZIP code when requesting an estimate. A city page is informational and does not guarantee that every address is currently covered.</p></div><div className="rounded-3xl bg-white p-7"><p className="font-extrabold text-ink">Not sure which service you need?</p><p className="mt-2 text-sm leading-6 text-slate-600">Tell us the surface, approximate size, condition and location so the requested service can be reviewed.</p><Link href="/service-areas/" className="mt-5 inline-flex items-center gap-2 font-extrabold text-forest">Browse service areas <ArrowRight size={16} aria-hidden="true"/></Link></div></div></section>
  <footer className="bg-[#0d261f] py-8 text-white"><div className="container-shell flex flex-col justify-between gap-3 text-sm sm:flex-row"><span>© {new Date().getFullYear()} {siteConfig.name}</span><Link href="/" className="font-bold text-[#ffc36f]">Back to homepage</Link></div></footer>
 </main>;
}
