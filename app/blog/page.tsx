import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Carpet Cleaning Tips & Guides",
  description: "Practical carpet, rug, upholstery and floor-care advice from Idaho Carpet Care. Learn how to handle stains, pet odors and everyday carpet maintenance.",
  alternates: { canonical: "/blog/" },
  openGraph: { title: "Carpet Cleaning Tips & Guides | Idaho Carpet Care", description: "Practical carpet, rug, upholstery and floor-care advice from Idaho Carpet Care.", url: "/blog/", type: "website" },
};

export default function BlogIndex() {
  return <><SiteHeader /><main className="min-h-screen bg-white text-[#10302d]"><section className="bg-[#10302d] text-white"><div className="container-shell py-16 sm:py-20"><p className="eyebrow text-[#f4a340]">Idaho Carpet Care Resources</p><h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Carpet Cleaning Tips &amp; Guides</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-white/80">Practical information to help Idaho homeowners care for carpet, remove everyday stains and understand persistent odors.</p></div></section><section className="container-shell py-14"><article className="grid overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-[1.1fr_.9fr]"><div className="relative min-h-[250px] bg-[#eaf5f3]"><Image src="/brand/pet-urine-smell-carpet-guide.svg" alt="Pet urine odor removal guide with dog and cat" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover"/></div><div className="p-7 sm:p-10"><p className="eyebrow text-[#087da0]">Pet Stains &amp; Odors</p><h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">How to Get Pet Urine Smell Out of Carpet: A Complete Guide</h2><p className="mt-4 leading-7 text-slate-600">Learn how to treat fresh and old accidents, why odors return, what mistakes to avoid and when carpet padding may need attention.</p><Link href="/blog/how-to-get-pet-urine-smell-out-of-carpet/" className="mt-6 inline-flex rounded-lg bg-[#087da0] px-5 py-3 font-bold text-white">Read the Guide →</Link></div></article>
          <article className="mt-8 grid overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-[1.1fr_.9fr]"><div className="relative min-h-[250px] bg-[#eaf5f3]"><Image src="/brand/carpet-drying-time-guide.svg" alt="How long carpet takes to dry after cleaning" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover"/></div><div className="p-7 sm:p-10"><p className="eyebrow text-[#087da0]">Carpet Care · Drying &amp; Maintenance</p><h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">How Long Does Carpet Take to Dry After Cleaning?</h2><p className="mt-4 leading-7 text-slate-600">Compare drying times by cleaning method, learn what slows drying and find practical ways to help carpet dry safely.</p><Link href="/blog/how-long-does-carpet-take-to-dry-after-cleaning/" className="mt-6 inline-flex rounded-lg bg-[#087da0] px-5 py-3 font-bold text-white">Read the Guide →</Link></div></article>
</section></main></>;
}
