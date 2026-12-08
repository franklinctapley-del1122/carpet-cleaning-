import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { serviceCities, siteConfig } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
 title: "Carpet Cleaning Service Areas in Idaho | Idaho Carpet Care",
 description: "Browse Idaho Carpet Care city service-area information. Check your city and ZIP code to confirm current carpet cleaning and floor-care availability.",
 alternates: { canonical: "/service-areas/" },
 openGraph: { title: "Idaho Carpet Care Service Areas", description: "Browse city-level carpet cleaning and floor-care information across Idaho.", url: "https://idahocarpetcare.com/service-areas/", type: "website" }
};

export default function ServiceAreasPage() {
 return <main className="min-h-screen bg-white"><SiteHeader/>
  <section className="hero-grid py-20 text-white sm:py-24"><div className="container-shell"><p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.14em]"><MapPin size={14}/> Idaho service locations</p><h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight sm:text-6xl">Carpet Cleaning Service Areas Across Idaho</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-white/85">Browse the Idaho cities listed below to find local carpet and floor-care information. Coverage can vary by address, requested service and scheduling availability. Share your ZIP code when requesting an estimate so the exact location can be checked.</p><Link href="/#estimate" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f4a340] px-7 py-4 font-extrabold text-[#1b2b24]">Check My Location <ArrowRight size={18}/></Link></div></section>
  <section className="section-space"><div className="container-shell"><div className="max-w-3xl"><p className="eyebrow text-forest">Idaho cities</p><h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Explore service-area information by city</h2><p className="mt-4 leading-7 text-slate-600">Select a city to view local service information and links to relevant cleaning services. These pages do not represent a guarantee of coverage; confirm availability for your exact address before scheduling.</p></div><div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{serviceCities.map(city=><Link key={city.slug} href={`/carpet-cleaning-${city.slug}-id/`} className="group flex items-center justify-between rounded-xl border border-slate-200 p-4 font-bold text-ink transition hover:border-[#267f80] hover:bg-[#eaf5f3]"><span className="flex items-center gap-3"><MapPin size={17} className="text-forest"/>{city.name}</span><ArrowRight size={16} className="text-forest transition group-hover:translate-x-1"/></Link>)}</div>
    <div className="mt-12 rounded-3xl bg-sand p-7 sm:p-9"><h2 className="text-2xl font-black text-ink">Browse cleaning services by category</h2><p className="mt-3 max-w-2xl leading-7 text-slate-600">Choose a service to explore its details and available city-specific information.</p><Link href="/services/" className="mt-5 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 font-extrabold text-white">Explore all cleaning services <ArrowRight size={17}/></Link></div></div></section>
  <section className="section-space bg-sand"><div className="container-shell"><h2 className="text-2xl font-black text-ink">Not sure if your address is covered?</h2><p className="mt-3 max-w-2xl leading-7 text-slate-600">Send your city, ZIP code and the service you need. Idaho Carpet Care can review the request and confirm current availability before an appointment is discussed.</p><Link href="/contact-us/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 font-extrabold text-white">Contact Us <ArrowRight size={17}/></Link></div></section>
  <footer className="bg-[#0d261f] py-8 text-white"><div className="container-shell flex flex-col justify-between gap-3 text-sm sm:flex-row"><span>© {new Date().getFullYear()} {siteConfig.name}</span><Link href="/" className="font-bold text-[#ffc36f]">Back to homepage</Link></div></footer>
 </main>;
}
