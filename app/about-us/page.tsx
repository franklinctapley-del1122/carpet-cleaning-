import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "About Idaho Carpet Care | Carpet & Floor Care in Idaho",
  description: "Learn about Idaho Carpet Care's residential and commercial carpet and floor-care services, service approach and how to request an estimate.",
  alternates: { canonical: "/about-us/" },
  openGraph: { title: "About Idaho Carpet Care", description: "Learn about Idaho Carpet Care and its carpet and floor-care services for Idaho homes and businesses.", url: "https://idahocarpetcare.com/about-us/", type: "website" },
};

const approach = [
  "Understand the surface, material and condition before discussing a cleaning approach.",
  "Ask about stains, odours, previous treatments and any care instructions.",
  "Review the property location and confirm whether the requested service is available.",
  "Discuss the project scope and estimate before an appointment is arranged.",
];

export default function AboutUsPage() {
  return <main className="min-h-screen bg-white"><SiteHeader />
    <section className="hero-grid py-20 text-white sm:py-28"><div className="container-shell">
      <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.14em]"><Sparkles size={14} className="text-[#ffc36f]"/> About Idaho Carpet Care</p>
      <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight sm:text-6xl">A thoughtful approach to carpet and floor care.</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85">Idaho Carpet Care provides a range of carpet, rug, upholstery and floor-care services for residential and commercial properties. We help customers identify the service that may suit their surfaces and project needs, then review location and availability before an estimate or appointment is confirmed.</p>
      <Link href="/#estimate" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f4a340] px-7 py-4 font-extrabold text-[#1b2b24]">Request an Estimate <ArrowRight size={18}/></Link>
    </div></section>
    <section className="section-space"><div className="container-shell grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
      <div><p className="eyebrow text-forest">Who we are</p><h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Carpet cleaning and care for everyday spaces</h2>
        <p className="mt-5 leading-8 text-slate-600">Carpets and other household surfaces experience daily foot traffic, spills, tracked-in soil and regular use. Different materials need different care, so a useful service conversation starts with understanding what needs cleaning rather than assuming one method is right for every surface.</p>
        <p className="mt-4 leading-8 text-slate-600">Our listed services include residential and commercial carpet cleaning, area rug cleaning, pet stain and odour treatment, upholstery cleaning, tile and grout cleaning, natural stone care, grout sealing, hardwood floor cleaning, leather cleaning and carpet or fibre protection. The appropriate service depends on the material, condition and details of the job.</p>
        <p className="mt-4 leading-8 text-slate-600">Idaho Carpet Care is building clear service information so homeowners and businesses can understand their options, share project details and check whether their location is currently covered.</p>
      </div>
      <aside className="h-fit rounded-3xl bg-sand p-8"><p className="eyebrow text-forest">Our service approach</p><h2 className="mt-3 text-2xl font-black text-ink">Clear information before the work begins</h2><ul className="mt-6 space-y-4">{approach.map(item=><li key={item} className="flex gap-3 text-sm leading-6 text-slate-700"><CheckCircle2 size={19} className="mt-0.5 shrink-0 text-forest"/>{item}</li>)}</ul></aside>
    </div></section>
    <section className="section-space bg-sand"><div className="container-shell"><div className="mx-auto max-w-3xl text-center"><p className="eyebrow text-forest">Services</p><h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Care options for different surfaces</h2><p className="mt-4 leading-7 text-slate-600">Explore the service list and tell us about your property, surface and location. Service availability is confirmed for each request.</p></div><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{["Residential & commercial carpet cleaning","Area rug cleaning","Pet stain & odour treatment","Upholstery & leather cleaning","Tile, grout & natural stone care","Hardwood floor cleaning & carpet protection"].map(item=><div key={item} className="rounded-2xl bg-white p-6 font-bold text-ink shadow-sm">{item}</div>)}</div><div className="mt-10 text-center"><Link href="/#services" className="inline-flex items-center gap-2 font-extrabold text-forest">Explore all services <ArrowRight size={17}/></Link></div></div></section>
    <section className="section-space"><div className="container-shell rounded-[28px] bg-[#123d31] px-7 py-12 text-center text-white sm:px-12"><p className="eyebrow text-[#ffc36f]">Let's discuss your project</p><h2 className="mx-auto mt-3 max-w-3xl text-3xl font-black sm:text-4xl">Tell us what needs cleaning and where your property is located.</h2><p className="mx-auto mt-4 max-w-2xl leading-7 text-white/75">Share your city or ZIP code, the service you need and a few project details. The team can review your request and confirm the next step.</p><Link href="/contact-us/" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#f4a340] px-7 py-4 font-extrabold text-[#1b2b24]">Contact Us <ArrowRight size={18}/></Link></div></section>
    <footer className="bg-[#0d261f] py-8 text-white"><div className="container-shell flex flex-col justify-between gap-3 text-sm sm:flex-row"><span>© {new Date().getFullYear()} Idaho Carpet Care</span><Link href="/" className="font-bold text-[#ffc36f]">Back to homepage</Link></div></footer>
  </main>;
}
