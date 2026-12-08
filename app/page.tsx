import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown, Clock3, MapPin, Phone, ShieldCheck, Sparkles, Star } from "lucide-react";
import { proposedServices, siteConfig } from "@/lib/site";

const benefits = [
  "Clear recommendations before work begins",
  "A service plan based on your space and needs",
  "Straightforward estimate request process",
];

const steps = [
  { number: "01", title: "Tell us what needs cleaning", body: "Share the rooms, flooring or furniture you want help with." },
  { number: "02", title: "Get a clear estimate", body: "We’ll confirm the details needed to prepare an accurate estimate." },
  { number: "03", title: "Choose a convenient time", body: "Once service availability is confirmed, arrange a time that works for you." },
];

const faqs = [
  { q: "What areas do you serve in Idaho?", a: "Our planned service-area structure covers selected Idaho communities. The final service list will be published after local coverage is confirmed." },
  { q: "How do I get a carpet-cleaning estimate?", a: "Use the estimate form and share your contact details, ZIP code and the service you need. The form is a front-end starting point; a booking or CRM integration must be connected before launch." },
  { q: "Which cleaning services are available?", a: "The service categories shown here are proposed from the project reference. Actual availability must be confirmed by the business before these pages go live." },
  { q: "How soon can I book?", a: "Scheduling depends on the business’s confirmed service area and availability. Contact details and scheduling rules will be added once provided." },
];

export default function HomePage() {
  return (
    <main>
      <div className="bg-[#102d24] text-white">
        <div className="container-shell flex min-h-10 items-center justify-between gap-3 text-xs sm:text-sm">
          <p className="font-medium text-white/85">Carpet care information for Idaho homes and businesses</p>
          <a href="#estimate" className="hidden items-center gap-1 font-bold text-[#f8bd69] sm:flex">Request an estimate <ArrowRight size={14} /></a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur">
        <div className="container-shell flex h-[76px] items-center justify-between gap-5">
          <Link href="/" className="flex items-center gap-3" aria-label="Carpet Cleaning Idaho home">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#176b52] text-white"><Sparkles size={22} /></span>
            <span className="leading-tight"><span className="block text-base font-black tracking-tight text-ink">IDAHO CARPET CARE</span><span className="text-[10px] font-bold uppercase tracking-[.18em] text-forest">A cleaner-feeling space</span></span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 lg:flex">
            <a href="#services" className="transition hover:text-forest">Services</a>
            <a href="#why-us" className="transition hover:text-forest">Why Choose Us</a>
            <a href="#process" className="transition hover:text-forest">How It Works</a>
            <a href="#faqs" className="transition hover:text-forest">FAQs</a>
          </nav>
          <a href="#estimate" className="inline-flex items-center gap-2 rounded-full bg-[#f4a340] px-5 py-3 text-sm font-extrabold text-[#1d2b24] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#f7b65f]">Free Estimate <ArrowRight size={16} /></a>
        </div>
      </header>

      <section className="hero-grid overflow-hidden text-white">
        <div className="container-shell grid min-h-[610px] items-center gap-12 py-16 lg:grid-cols-[1.02fr_.98fr] lg:py-20">
          <div className="max-w-[620px]">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.14em] text-white/90"><Sparkles size={14} className="text-[#ffc36f]" /> A fresher space starts here</div>
            <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[62px]">A cleaner feel for the carpets you live on.</h1>
            <p className="mt-6 max-w-[550px] text-lg leading-8 text-white/80">Explore carpet and floor-care options for Idaho homes and businesses. Tell us what needs attention and take the first step toward a tailored estimate.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#estimate" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#f4a340] px-7 font-extrabold text-[#1b2b24] shadow-lg transition hover:-translate-y-1 hover:bg-[#f7b65f]">Get a Free Estimate <ArrowRight size={18} /></a>
              <a href="#services" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/35 px-7 font-bold text-white transition hover:bg-white/10">Explore Services</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-white/80">
              <span className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="text-[#ffc36f]" /> Clear next steps</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="text-[#ffc36f]" /> Estimate-first approach</span>
            </div>
          </div>
          <div className="relative">
            <div className="hero-photo min-h-[390px] rounded-[32px] shadow-2xl ring-1 ring-white/20 sm:min-h-[470px]" role="img" aria-label="Bright, comfortable living room with a clean area rug" />
            <div className="absolute -bottom-5 left-4 max-w-[270px] rounded-2xl bg-white p-5 text-ink shadow-soft sm:-left-7">
              <div className="mb-2 flex items-center gap-2 text-forest"><ShieldCheck size={19} /><span className="text-xs font-extrabold uppercase tracking-wider">A simple process</span></div>
              <p className="text-lg font-extrabold leading-snug">Tell us what you need. We’ll help with the next step.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-100 bg-white py-7">
        <div className="container-shell grid gap-5 text-center sm:grid-cols-3 sm:text-left">
          <div className="flex items-center justify-center gap-3 sm:justify-start"><span className="grid h-11 w-11 place-items-center rounded-xl bg-mint text-forest"><MapPin size={20} /></span><div><p className="font-extrabold text-ink">Idaho-focused</p><p className="text-sm text-slate-500">Local service areas to be confirmed</p></div></div>
          <div className="flex items-center justify-center gap-3 sm:justify-start"><span className="grid h-11 w-11 place-items-center rounded-xl bg-mint text-forest"><Clock3 size={20} /></span><div><p className="font-extrabold text-ink">Simple estimate process</p><p className="text-sm text-slate-500">Share your needs in a few steps</p></div></div>
          <div className="flex items-center justify-center gap-3 sm:justify-start"><span className="grid h-11 w-11 place-items-center rounded-xl bg-mint text-forest"><Phone size={20} /></span><div><p className="font-extrabold text-ink">Easy to get started</p><p className="text-sm text-slate-500">Send a request online</p></div></div>
        </div>
      </section>

      <section id="services" className="section-space bg-sand">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center"><p className="eyebrow text-forest">Explore our services</p><h2 className="mt-4 text-3xl font-black tracking-tight text-ink sm:text-4xl">Care options for the spaces that matter.</h2><p className="mt-4 leading-7 text-slate-600">Choose a service category to learn more. These are proposed categories and will be finalized against the business’s actual service offering.</p></div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {proposedServices.map((service, index) => (
              <article key={service.slug} className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#b7d8c9] hover:shadow-soft">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-mint text-forest"><Sparkles size={22} /></div>
                <p className="text-xs font-extrabold uppercase tracking-[.15em] text-slate-400">0{index + 1}</p>
                <h3 className="mt-2 text-lg font-extrabold leading-snug text-ink">{service.title}</h3>
                <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-600">{service.description}</p>
                <a href="#estimate" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-forest transition group-hover:gap-3">Ask about this service <ArrowRight size={16} /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="why-us" className="section-space bg-white">
        <div className="container-shell grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <div className="min-h-[390px] rounded-[28px] bg-[linear-gradient(145deg,#dcebe3,#f3e9d8)] p-8 sm:min-h-[450px]">
              <div className="flex h-full min-h-[320px] items-end rounded-[22px] bg-[linear-gradient(135deg,rgba(23,107,82,.12),rgba(20,37,31,.05))] p-7">
                <div className="max-w-xs rounded-2xl bg-white p-5 shadow-soft"><p className="eyebrow text-forest">Customer-first approach</p><p className="mt-2 text-xl font-black leading-snug text-ink">Helpful answers before you book.</p></div>
              </div>
            </div>
          </div>
          <div><p className="eyebrow text-forest">Why start with us</p><h2 className="mt-4 text-3xl font-black tracking-tight text-ink sm:text-4xl">Good service starts with clear communication.</h2><p className="mt-5 leading-7 text-slate-600">Choosing a cleaning service should feel straightforward. We’re building this experience around useful information, clear expectations and an easy way to ask about the right service for your space.</p><ul className="mt-7 space-y-4">{benefits.map((item) => <li key={item} className="flex gap-3 text-sm font-semibold text-slate-700"><CheckCircle2 className="mt-0.5 shrink-0 text-forest" size={19} />{item}</li>)}</ul><a href="#estimate" className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 font-bold text-white transition hover:bg-[#10563f]">Talk about your project <ArrowRight size={17} /></a></div>
        </div>
      </section>

      <section id="process" className="section-space bg-mint">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center"><p className="eyebrow text-forest">How it works</p><h2 className="mt-4 text-3xl font-black tracking-tight text-ink sm:text-4xl">Three simple steps to get started.</h2><p className="mt-4 leading-7 text-slate-600">A clear path from your first question to a service appointment.</p></div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">{steps.map((step) => <article key={step.number} className="rounded-2xl border border-[#d4e7dc] bg-white p-7"><p className="text-sm font-black tracking-widest text-forest">{step.number}</p><h3 className="mt-4 text-xl font-extrabold text-ink">{step.title}</h3><p className="mt-3 leading-7 text-slate-600">{step.body}</p></article>)}</div>
        </div>
      </section>

      <section id="estimate" className="section-space bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <div><p className="eyebrow text-forest">Request an estimate</p><h2 className="mt-4 text-3xl font-black tracking-tight text-ink sm:text-4xl">Tell us a little about your cleaning needs.</h2><p className="mt-5 leading-7 text-slate-600">Share the details below to prepare your estimate request. A secure form destination and business contact details must be connected before this form can receive submissions.</p><div className="mt-8 space-y-4 text-sm font-semibold text-slate-600"><p className="flex items-center gap-3"><MapPin className="text-forest" size={18} /> Idaho service areas — final coverage pending</p><p className="flex items-center gap-3"><ShieldCheck className="text-forest" size={18} /> No unverified ratings or guarantees displayed</p></div></div>
          <form className="rounded-[28px] border border-slate-200 bg-sand p-6 sm:p-9" action="#" method="get">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-bold text-ink">Your name<input required name="name" placeholder="Full name" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 font-normal outline-none transition focus:border-forest focus:ring-2 focus:ring-[#176b52]/10" /></label>
              <label className="text-sm font-bold text-ink">Phone number<input required name="phone" type="tel" placeholder="(208) 555-0123" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 font-normal outline-none transition focus:border-forest focus:ring-2 focus:ring-[#176b52]/10" /></label>
              <label className="text-sm font-bold text-ink">ZIP code<input required name="zip" inputMode="numeric" placeholder="Your ZIP code" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 font-normal outline-none transition focus:border-forest focus:ring-2 focus:ring-[#176b52]/10" /></label>
              <label className="text-sm font-bold text-ink">Service needed<select name="service" defaultValue="" required className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 font-normal outline-none transition focus:border-forest focus:ring-2 focus:ring-[#176b52]/10"><option value="" disabled>Select a service</option>{proposedServices.map((service) => <option key={service.slug} value={service.slug}>{service.title}</option>)}</select></label>
            </div>
            <label className="mt-5 block text-sm font-bold text-ink">A few details (optional)<textarea name="details" rows={4} placeholder="Tell us about the rooms, stains or surfaces..." className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3.5 font-normal outline-none transition focus:border-forest focus:ring-2 focus:ring-[#176b52]/10" /></label>
            <button type="button" disabled className="mt-6 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 font-extrabold text-white opacity-70">Form integration pending <ArrowRight size={17} /></button>
            <p className="mt-3 text-center text-xs leading-5 text-slate-500">This preview form is not connected yet. We’ll activate it after the business contact and booking method are confirmed.</p>
          </form>
        </div>
      </section>

      <section id="faqs" className="section-space bg-sand">
        <div className="container-shell grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div><p className="eyebrow text-forest">FAQs</p><h2 className="mt-4 text-3xl font-black tracking-tight text-ink sm:text-4xl">A few helpful answers.</h2><p className="mt-4 leading-7 text-slate-600">Have another question? Use the estimate section to tell us what you need.</p></div>
          <div className="space-y-3">{faqs.map((faq) => <details key={faq.q} className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-[#b7d8c9]"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold text-ink">{faq.q}<ChevronDown className="shrink-0 text-forest transition group-open:rotate-180" size={19} /></summary><p className="mt-4 pr-8 text-sm leading-7 text-slate-600">{faq.a}</p></details>)}</div>
        </div>
      </section>

      <section className="bg-[#123d31] py-16 text-white">
        <div className="container-shell flex flex-col items-start justify-between gap-7 md:flex-row md:items-center"><div><p className="eyebrow text-[#ffc36f]">Ready when you are</p><h2 className="mt-3 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">Take the first step toward a fresher space.</h2></div><a href="#estimate" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f4a340] px-7 py-4 font-extrabold text-[#1b2b24] transition hover:-translate-y-0.5 hover:bg-[#f7b65f]">Request a Free Estimate <ArrowRight size={18} /></a></div>
      </section>

      <footer className="bg-[#0d261f] py-12 text-white">
        <div className="container-shell grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2"><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-forest"><Sparkles size={22} /></span><span className="font-black tracking-tight">IDAHO CARPET CARE</span></div><p className="mt-5 max-w-sm text-sm leading-7 text-white/60">A clear, customer-friendly starting point for carpet and floor-care services across confirmed Idaho service areas.</p></div>
          <div><p className="font-extrabold">Explore</p><div className="mt-4 flex flex-col gap-3 text-sm text-white/65"><a href="#services" className="hover:text-white">Services</a><a href="#why-us" className="hover:text-white">Why Choose Us</a><a href="#process" className="hover:text-white">How It Works</a><a href="#faqs" className="hover:text-white">FAQs</a></div></div>
          <div><p className="font-extrabold">Get started</p><div className="mt-4 flex flex-col gap-3 text-sm text-white/65"><a href="#estimate" className="hover:text-white">Free Estimate</a><span>Business phone: to be added</span><span>Business email: to be added</span><span>Service area: Idaho (coverage pending)</span></div></div>
        </div>
        <div className="container-shell mt-10 border-t border-white/10 pt-6 text-xs text-white/40">© {new Date().getFullYear()} {siteConfig.name}. Business details and service availability pending confirmation.</div>
      </footer>
    </main>
  );
}