import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageCircle } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import EstimateForm from "@/components/EstimateForm";

export const metadata: Metadata = {
  title: "Contact Idaho Carpet Care | Request a Cleaning Estimate",
  description: "Contact Idaho Carpet Care about residential or commercial carpet cleaning, area rugs, upholstery and floor-care services. Send project details to request an estimate.",
  alternates: { canonical: "/contact-us/" },
  openGraph: { title: "Contact Idaho Carpet Care", description: "Send Idaho Carpet Care your project details and request a carpet or floor-cleaning estimate.", url: "https://idahocarpetcare.com/contact-us/", type: "website" },
};

export default function ContactUsPage() {
  return <main className="min-h-screen bg-white"><SiteHeader />
    <section className="hero-grid py-20 text-white sm:py-24"><div className="container-shell">
      <p className="eyebrow text-[#ffc36f]">Contact Idaho Carpet Care</p>
      <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight sm:text-6xl">Let's talk about your carpet cleaning project.</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85">Have a question about carpet cleaning, rugs, upholstery or floor care? Send your details using the form below. Include your city and ZIP code so service availability can be checked for your property.</p>
      <a href="#contact-form" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f4a340] px-7 py-4 font-extrabold text-[#1b2b24]">Send a Request <ArrowRight size={18}/></a>
    </div></section>
    <section id="contact-form" className="section-space"><div className="container-shell grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
      <div><p className="eyebrow text-forest">Get in touch</p><h2 className="mt-3 text-3xl font-black text-ink">Tell us how we can help.</h2><p className="mt-4 leading-7 text-slate-600">Use the estimate form to tell us about your property, the surface that needs attention and the service you are considering. We will use the information to review your request.</p>
        <div className="mt-8 space-y-4">
          <div className="flex gap-4 rounded-2xl border border-slate-200 p-5"><MessageCircle className="mt-1 shrink-0 text-forest" size={22}/><div><h3 className="font-extrabold text-ink">Estimate requests</h3><p className="mt-1 text-sm leading-6 text-slate-600">Share your name, phone number, city or ZIP code and project details through the secure form.</p></div></div>
          <div className="flex gap-4 rounded-2xl border border-slate-200 p-5"><MapPin className="mt-1 shrink-0 text-forest" size={22}/><div><h3 className="font-extrabold text-ink">Service area</h3><p className="mt-1 text-sm leading-6 text-slate-600">Idaho. Please provide your ZIP code so the exact address and service availability can be checked.</p></div></div>
          <div className="flex gap-4 rounded-2xl border border-slate-200 p-5"><Mail className="mt-1 shrink-0 text-forest" size={22}/><div><h3 className="font-extrabold text-ink">Email and phone</h3><p className="mt-1 text-sm leading-6 text-slate-600">Direct public contact details have not yet been confirmed. Please use the form for now.</p></div></div>
        </div>
      </div>
      <div><EstimateForm /></div>
    </div></section>
    <section className="bg-sand py-12"><div className="container-shell text-center"><h2 className="text-2xl font-black text-ink">Want to learn more about our services?</h2><p className="mt-2 text-slate-600">Read about our approach to carpet and floor care.</p><Link href="/about-us/" className="mt-5 inline-flex items-center gap-2 font-extrabold text-forest">About Idaho Carpet Care <ArrowRight size={17}/></Link></div></section>
    <footer className="bg-[#0d261f] py-8 text-white"><div className="container-shell flex flex-col justify-between gap-3 text-sm sm:flex-row"><span>© {new Date().getFullYear()} Idaho Carpet Care</span><Link href="/" className="font-bold text-[#ffc36f]">Back to homepage</Link></div></footer>
  </main>;
}
