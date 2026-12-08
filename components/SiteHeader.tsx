import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { proposedServices, serviceCities } from "@/lib/site";

export default function SiteHeader() {
  return (
    <>
    <div className="bg-[#267f80] text-white">
    <div className="container-shell flex min-h-[54px] flex-wrap items-center justify-between gap-x-5 gap-y-2 py-2 text-xs sm:text-sm">
    <div className="flex items-center gap-4 text-white/90"><span className="font-black tracking-wide">IDAHO CARPET CARE</span><span className="hidden h-5 w-px bg-white/40 sm:block"/><span className="hidden sm:inline">Residential • Commercial • Carpet & Floor Care</span></div>
    <div className="flex items-center gap-3 sm:gap-5"><span className="font-semibold">Idaho carpet & floor-care estimates</span><span className="hidden h-5 w-px bg-white/40 md:block"/><a href="/#estimate" className="font-extrabold text-white underline decoration-white/50 underline-offset-4">Request an Estimate</a></div>
    </div>
    </div>
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101313] text-white shadow-xl">
    <div className="container-shell grid min-h-[154px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-4 lg:grid-cols-[minmax(145px,245px)_1fr_auto] lg:gap-8">
    <Link href="/" aria-label="Idaho Carpet Care home" className="block min-w-0">
    <img src="/brand/Colorful%20Idaho%20Carpet%20Care%20Van%20Wrap.png" alt="Idaho Carpet Care full branded van artwork" className="h-auto max-h-[118px] w-full object-contain"/>
    </Link>
    <nav className="col-span-2 row-start-2 flex min-w-0 flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs font-bold text-white/90 sm:text-sm lg:col-span-1 lg:row-auto lg:gap-7">
    <a href="/" className="transition hover:text-[#55c4c2]">Home</a>
    <div className="group relative py-5">
    <Link href="/services/" className="inline-flex items-center gap-1.5 transition hover:text-[#55c4c2]">Services <ChevronDown size={15}/></Link>
    <div className="invisible absolute left-1/2 top-full z-50 w-[min(820px,88vw)] -translate-x-1/2 translate-y-2 rounded-sm bg-white p-6 text-[#252a2a] opacity-0 shadow-2xl transition duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
    <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
    {proposedServices.map(service=><Link key={service.slug} href={`/${service.slug}/`} className="rounded px-2 py-2 text-sm font-bold leading-6 hover:bg-[#eaf5f3] hover:text-[#176d6b]">{service.title}</Link>)}
    </div>
    </div>
    </div>
    <div className="group relative hidden py-5 sm:block">
    <Link href="/service-areas/" className="inline-flex items-center gap-1.5 transition hover:text-[#55c4c2]">Areas We Serve <ChevronDown size={15}/></Link>
    <div className="invisible absolute left-1/2 top-full z-50 w-[min(900px,90vw)] -translate-x-1/2 translate-y-2 rounded-sm bg-white p-6 text-[#252a2a] opacity-0 shadow-2xl transition duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
    <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3"><div><p className="text-xs font-black uppercase tracking-widest text-[#267f80]">Idaho Carpet Care</p><p className="mt-1 text-lg font-black">Explore our service areas</p></div><Link href="/service-areas/" className="text-xs font-bold text-[#267f80]">All service areas →</Link></div>
    <div className="grid gap-x-5 gap-y-2 sm:grid-cols-3 lg:grid-cols-4">
    {serviceCities.map(city=><Link key={city.slug} href={`/carpet-cleaning-${city.slug}-id/`} className="rounded px-2 py-2 text-sm font-bold hover:bg-[#eaf5f3] hover:text-[#176d6b]">{city.name}</Link>)}
    </div>
    </div>
    </div>
    <Link href="/about-us/" className="transition hover:text-[#55c4c2]">About Us</Link>
    <Link href="/contact-us/" className="transition hover:text-[#55c4c2]">Contact Us</Link>
    </nav>
    <div className="flex flex-col items-stretch gap-2">
    <a href="/#estimate" className="whitespace-nowrap rounded-md bg-[#267f80] px-5 py-3 text-center text-xs font-black tracking-wide transition hover:bg-[#31999a] sm:text-sm">BOOK NOW</a>
    <a href="/#estimate" className="whitespace-nowrap rounded-md bg-[#267f80] px-5 py-3 text-center text-xs font-black tracking-wide transition hover:bg-[#31999a] sm:text-sm">FREE ESTIMATE</a>
    </div>
    </div>
    </header>
    </>
  );
}
