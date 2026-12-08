import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { proposedServices, serviceCities, siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...proposedServices.map((service) => ({ slug: service.slug })), ...serviceCities.map((city) => ({ slug: `carpet-cleaning-${city.slug}-id` }))];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = proposedServices.find((item) => item.slug === slug);
  const city = serviceCities.find((item) => `carpet-cleaning-${item.slug}-id` === slug);
  if (service) return { title: service.title, description: `${service.title} information from ${siteConfig.name}. Explore the service and ask about an estimate in Idaho.`, alternates: { canonical: `/${service.slug}/` } };
  if (city) return { title: `Carpet Cleaning in ${city.name}, Idaho | ${siteConfig.name}`, description: `Learn about residential and commercial carpet cleaning, rug care and floor-care services in ${city.name}, Idaho. Contact ${siteConfig.name} to ask about local availability and an estimate.`, alternates: { canonical: `/${slug}/` } };
  return { title: "Page not found" };
}

function CityLanding({ cityName }: { cityName: string }) {\n  const cityServices = proposedServices.slice(0, 6);\n  return (\n    <main className="min-h-screen bg-white">\n      <header className="border-b border-slate-100 bg-white"><div className="container-shell flex min-h-[82px] items-center justify-between gap-4"><Link href="/" aria-label="Idaho Carpet Care home"><img src="/brand/idaho-carpet-care-logo.svg" alt="Idaho Carpet Care logo" className="h-14 w-auto max-w-[250px] object-contain" /></Link><Link href="/#estimate" className="rounded-full bg-[#f4a340] px-5 py-3 text-sm font-extrabold text-[#1b2b24]">Request an Estimate</Link></div></header>\n      <section className="bg-[#103d32] py-20 text-white sm:py-24"><div className="container-shell"><Link href="/#service-areas" className="inline-flex items-center gap-2 text-sm font-bold text-white/75 hover:text-white"><ArrowLeft size={16}/> All Idaho service areas</Link><p className="mt-9 text-xs font-extrabold uppercase tracking-[.18em] text-[#ffc36f]">Idaho Carpet Care · Local service area</p><h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">Carpet Cleaning in ${"${cityName}"}, Idaho</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">Looking for carpet cleaning in ${"${cityName}"}, Idaho? Explore carpet and floor-care services for homes and businesses, then share your location and project details to ask about availability. Service coverage and appointment options should be confirmed before booking.</p><Link href="/#estimate" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f4a340] px-7 py-4 font-extrabold text-[#1b2b24]">Request an Estimate <ArrowRight size={18}/></Link></div></section>\n      <section className="section-space"><div className="container-shell grid gap-12 lg:grid-cols-[1.1fr_.9fr]"><div><p className="eyebrow text-forest">Local carpet and floor care</p><h2 className="mt-4 text-3xl font-black tracking-tight text-ink">Cleaning services for ${"${cityName}"} homes and businesses</h2><p className="mt-5 leading-8 text-slate-600">Carpets and soft surfaces can collect tracked-in soil, everyday foot traffic, spills and pet-related messes. The right cleaning approach depends on the carpet fibre, surface construction, condition and the type of concern. Tell us about the rooms or items you want cleaned, any spots or odours you have noticed, and your ${"${cityName}"} ZIP code so the team can review your request.</p><p className="mt-4 leading-8 text-slate-600">Idaho Carpet Care also lists rug, upholstery and selected hard-floor care. Methods and availability vary by material and project. Ask about the service that matches your property and confirm that your address is within the current service area before arranging an appointment.</p><h3 className="mt-8 text-xl font-extrabold text-ink">Services to explore</h3><div className="mt-5 grid gap-3 sm:grid-cols-2">{cityServices.map(item=><Link key={item.slug} href={`/${item.slug}/`} className="rounded-xl border border-slate-200 p-4 font-bold text-forest hover:bg-sand">{item.title} <ArrowRight size={15} className="inline"/></Link>)}</div></div><aside className="h-fit rounded-3xl bg-sand p-8"><p className="eyebrow text-forest">Get started in ${"${cityName}"}</p><h2 className="mt-3 text-2xl font-black text-ink">Ask about local availability.</h2><p className="mt-4 leading-7 text-slate-600">Include your city, ZIP code, property type and the service you need. The team can review your request and confirm whether your location can be accommodated.</p><Link href="/#estimate" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 font-extrabold text-white">Request an Estimate <ArrowRight size={17}/></Link></aside></div></section>\n      <section className="section-space bg-sand"><div className="container-shell max-w-4xl"><p className="eyebrow text-forest">Common questions</p><h2 className="mt-3 text-3xl font-black text-ink">Carpet cleaning in ${"${cityName}"}: FAQs</h2><div className="mt-8 space-y-4"><details className="rounded-2xl border border-slate-200 bg-white p-6"><summary className="cursor-pointer font-extrabold text-ink">Do you provide carpet cleaning in ${"${cityName}"}, Idaho?</summary><p className="mt-4 leading-7 text-slate-600">Please share your ZIP code and project details to confirm current service availability for your exact address.</p></details><details className="rounded-2xl border border-slate-200 bg-white p-6"><summary className="cursor-pointer font-extrabold text-ink">What services can I ask about?</summary><p className="mt-4 leading-7 text-slate-600">The service list includes residential and commercial carpet cleaning, area rugs, upholstery and selected hard-floor care. Suitability depends on the material and condition.</p></details><details className="rounded-2xl border border-slate-200 bg-white p-6"><summary className="cursor-pointer font-extrabold text-ink">How do I get an estimate?</summary><p className="mt-4 leading-7 text-slate-600">Use the estimate form and include your ${"${cityName}"} ZIP code, the areas or items involved and any stains or concerns.</p></details></div></div></section>\n      <footer className="bg-[#0d261f] py-8 text-white"><div className="container-shell flex flex-col justify-between gap-3 text-sm sm:flex-row"><span>© {new Date().getFullYear()} {siteConfig.name}</span><Link href="/" className="font-bold text-[#ffc36f]">Back to homepage</Link></div></footer>\n    </main>\n  );\n}\n\nexport default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = proposedServices.find((item) => item.slug === slug);
  const city = serviceCities.find((item) => `carpet-cleaning-${item.slug}-id` === slug);
  if (!service && !city) notFound();
  if (city) return <CityLanding cityName={city.name} />;

  const questions = [
    { q: `What is included with ${service.title.toLowerCase()}?`, a: "The right scope depends on the surfaces, their condition and the work requested. Share details about your project so the business can confirm what is included before you book." },
    { q: "How much does this service cost?", a: "Pricing depends on the project details. Request an estimate with your location, the area or items involved and any concerns you would like addressed." },
    { q: "Do you serve my Idaho location?", a: "Service availability depends on the business’s confirmed coverage. Include your city or ZIP code in your estimate request to check availability." },
  ];

  return (
    <main className="min-h-screen bg-white">
      <header className="border-b border-slate-100 bg-white">
        <div className="container-shell flex min-h-[82px] items-center justify-between gap-4">
          <Link href="/" aria-label="Idaho Carpet Care home"><img src="/brand/idaho-carpet-care-logo.svg" alt="Idaho Carpet Care logo with Idaho mountain scenery and carpet-cleaning wand" className="h-14 w-auto max-w-[250px] object-contain" /></Link>
          <Link href="/#estimate" className="rounded-full bg-[#f4a340] px-5 py-3 text-sm font-extrabold text-[#1b2b24]">Request an Estimate</Link>
        </div>
      </header>
      <section className="bg-[#103d32] py-20 text-white sm:py-24">
        <div className="container-shell">
          <Link href="/#services" className="inline-flex items-center gap-2 text-sm font-bold text-white/75 hover:text-white"><ArrowLeft size={16}/> All services</Link>
          <p className="mt-9 text-xs font-extrabold uppercase tracking-[.18em] text-[#ffc36f]">Idaho Carpet Care · Services</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">{service.title} in Idaho</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">{service.description} Contact us to discuss your space, confirm availability and request an estimate.</p>
          <Link href="/#estimate" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f4a340] px-7 py-4 font-extrabold text-[#1b2b24]">Request a Free Estimate <ArrowRight size={18}/></Link>
        </div>
      </section>
      <section className="section-space">
        <div className="container-shell grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="eyebrow text-forest">About this service</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-ink">A service plan that starts with your space.</h2>
            <p className="mt-5 leading-8 text-slate-600">{service.description} Every project is different. The surfaces involved, their condition, access and your priorities all help determine the appropriate scope of work.</p>
            <h3 className="mt-8 text-xl font-extrabold text-ink">What to share when requesting an estimate</h3>
            <ul className="mt-5 space-y-4">{["Your Idaho city or ZIP code","The rooms, surfaces or items you want cleaned","Approximate size or number of items, if known","Any stains, odors or particular concerns"].map((item) => <li key={item} className="flex gap-3 text-slate-600"><CheckCircle2 size={19} className="mt-0.5 shrink-0 text-forest"/>{item}</li>)}</ul>
          </div>
          <aside className="h-fit rounded-3xl bg-sand p-8">
            <p className="eyebrow text-forest">Get started</p>
            <h2 className="mt-3 text-2xl font-black text-ink">Ask about {service.title.toLowerCase()}.</h2>
            <p className="mt-4 leading-7 text-slate-600">Send your project details and location. The business can confirm coverage, scope and estimate options.</p>
            <Link href="/#estimate" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 font-extrabold text-white">Request an Estimate <ArrowRight size={17}/></Link>
          </aside>
        </div>
      </section>
      <section className="section-space bg-sand">
        <div className="container-shell max-w-4xl">
          <p className="eyebrow text-forest">Common questions</p>
          <h2 className="mt-3 text-3xl font-black text-ink">Questions about {service.title.toLowerCase()}.</h2>
          <div className="mt-8 space-y-4">{questions.map((item) => <details key={item.q} className="rounded-2xl border border-slate-200 bg-white p-6"><summary className="cursor-pointer font-extrabold text-ink">{item.q}</summary><p className="mt-4 leading-7 text-slate-600">{item.a}</p></details>)}</div>
        </div>
      </section>
      <footer className="bg-[#0d261f] py-8 text-white"><div className="container-shell flex flex-col justify-between gap-3 text-sm sm:flex-row"><span>© {new Date().getFullYear()} {siteConfig.name}</span><Link href="/" className="font-bold text-[#ffc36f]">Back to homepage</Link></div></footer>
    </main>
  );
}
