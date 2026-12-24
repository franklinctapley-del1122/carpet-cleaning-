"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { proposedServices, serviceCities } from "@/lib/site";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <>
    <div className="bg-[#087da0] text-white">
      <div className="container-shell flex min-h-10 items-center justify-between gap-3 py-2 text-[11px] sm:min-h-[46px] sm:text-sm">
        <span className="font-black tracking-wide">IDAHO CARPET CARE</span>
        <div className="flex items-center gap-3"><span className="hidden sm:inline">Residential • Commercial • Carpet & Floor Care</span><a href="/#estimate" className="font-extrabold underline underline-offset-4">Free Estimate</a></div>
      </div>
    </div>
    <header className="sticky top-0 z-50 border-b border-white/10 bg-white text-[#17364b] shadow-sm">
      <div className="container-shell flex min-h-[78px] items-center justify-between gap-3 py-3 lg:min-h-[112px] lg:gap-7">
        <Link href="/" aria-label="Idaho Carpet Care home" onClick={closeMenu} className="block min-w-0 flex-1 lg:max-w-[235px]">
          <img src="/brand/Colorful%20Idaho%20Carpet%20Care%20Van%20Wrap.png" alt="Idaho Carpet Care" className="h-auto max-h-[62px] w-full object-contain lg:max-h-[90px]"/>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 text-sm font-bold text-[#174b68] xl:flex">
          <Link href="/">Home</Link>
          <div className="group relative py-5"><Link href="/services/" className="inline-flex items-center gap-1">Services <ChevronDown size={15}/></Link>
            <div className="invisible absolute left-1/2 top-full z-50 w-[min(820px,88vw)] -translate-x-1/2 rounded-xl bg-white p-6 text-[#252a2a] opacity-0 shadow-2xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{proposedServices.map(s=><Link key={s.slug} href={`/${s.slug}/`} className="rounded px-2 py-2 text-sm hover:bg-[#eaf5f3]">{s.title}</Link>)}</div>
            </div>
          </div>
          <div className="group relative py-5"><Link href="/service-areas/" className="inline-flex items-center gap-1">Areas We Serve <ChevronDown size={15}/></Link>
            <div className="invisible absolute left-1/2 top-full z-50 w-[min(900px,90vw)] -translate-x-1/2 rounded-xl bg-white p-6 text-[#252a2a] opacity-0 shadow-2xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-4">{serviceCities.map(c=><Link key={c.slug} href={`/carpet-cleaning-${c.slug}-id/`} className="rounded px-2 py-2 text-sm hover:bg-[#eaf5f3]">{c.name}</Link>)}</div>
            </div>
          </div>
          <Link href="/blog/">Blog</Link><Link href="/about-us/">About Us</Link><Link href="/contact-us/">Contact Us</Link>
        </nav>
        <div className="hidden items-center gap-2 xl:flex"><a href="/#estimate" className="whitespace-nowrap rounded-md bg-[#087da0] px-4 py-3 text-sm font-black">BOOK NOW</a><a href="/#estimate" className="whitespace-nowrap rounded-md border border-white/35 px-4 py-3 text-sm font-black">FREE ESTIMATE</a></div>
        <button type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={()=>setMenuOpen(!menuOpen)} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-[#075b83] xl:hidden">{menuOpen ? <X size={23}/> : <Menu size={23}/>}</button>
      </div>
      {menuOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="max-h-[calc(100dvh-118px)] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-6 pt-3 xl:hidden">
        <div className="mx-auto flex max-w-3xl flex-col">
          <Link href="/" onClick={closeMenu} className="border-b border-slate-100 py-3.5 font-bold text-[#174b68]">Home</Link>
          <Link href="/services/" onClick={closeMenu} className="border-b border-slate-100 py-3.5 font-bold">All Services</Link>
          <details className="border-b border-white/10 py-3"><summary className="flex cursor-pointer list-none items-center justify-between py-1 font-bold">Browse Services <ChevronDown size={18}/></summary><div className="mt-2 grid gap-1 rounded-lg bg-[#f3f8fa] p-2 sm:grid-cols-2">{proposedServices.map(s=><Link key={s.slug} href={`/${s.slug}/`} onClick={closeMenu} className="rounded-md px-3 py-2.5 text-sm text-[#31536a] hover:bg-[#eaf5f8]">{s.title}</Link>)}</div></details>
          <Link href="/service-areas/" onClick={closeMenu} className="border-b border-white/10 py-3.5 font-bold">All Service Areas</Link>
          <details className="border-b border-white/10 py-3"><summary className="flex cursor-pointer list-none items-center justify-between py-1 font-bold">Browse Idaho Cities <ChevronDown size={18}/></summary><div className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-white/5 p-2 sm:grid-cols-3">{serviceCities.map(c=><Link key={c.slug} href={`/carpet-cleaning-${c.slug}-id/`} onClick={closeMenu} className="rounded-md px-3 py-2.5 text-sm text-white/85 hover:bg-white/10">{c.name}</Link>)}</div></details>
          <Link href="/blog/" onClick={closeMenu} className="border-b border-slate-100 py-3.5 font-bold">Blog</Link>
          <Link href="/about-us/" onClick={closeMenu} className="border-b border-white/10 py-3.5 font-bold">About Us</Link><Link href="/contact-us/" onClick={closeMenu} className="border-b border-white/10 py-3.5 font-bold">Contact Us</Link>
          <a href="/#estimate" onClick={closeMenu} className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#087da0] px-5 py-3 font-black">BOOK NOW <ArrowRight size={17}/></a>
          <a href="/#estimate" onClick={closeMenu} className="mt-2 inline-flex min-h-12 items-center justify-center rounded-lg border border-[#b9d4df] text-[#075b83] px-5 py-3 font-black">GET A FREE ESTIMATE</a>
        </div>
      </nav>}
    </header>
  </>;
}