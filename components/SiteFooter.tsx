import Link from "next/link";
import { siteConfig, proposedServices } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="bg-[#dcebf5] py-12 text-[#174b68]">
      <div className="container-shell grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <Link href="/" aria-label="Idaho Carpet Care homepage" className="inline-block">
            <img src="/brand/Colorful%20Idaho%20Carpet%20Care%20Van%20Wrap.png" alt="Idaho Carpet Care" className="w-[260px] max-w-full object-contain" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-[#496779]">Explore residential and commercial carpet cleaning and related floor-care information for Idaho properties. Confirm service availability for your address before booking.</p>
        </div>
        <div>
          <p className="font-extrabold">Explore</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
            <Link href="/services/" className="hover:text-white">All Services</Link>
            <Link href="/blog/" className="hover:text-white">Blog &amp; Guides</Link>
            <Link href="/about-us/" className="hover:text-white">About Us</Link>
            <Link href="/service-areas/" className="hover:text-white">Service Areas</Link>
            <Link href="/contact-us/" className="hover:text-white">Contact</Link>
          </div>
        </div>
        <div>
          <p className="font-extrabold">Popular services</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
            {proposedServices.slice(0, 5).map((service) => <Link key={service.slug} href={`/${service.slug}/`} className="hover:text-white">{service.title}</Link>)}
          </div>
          <Link href="/#estimate" className="mt-5 inline-flex rounded-full bg-[#f4a340] px-5 py-3 text-sm font-extrabold text-[#1b2b24] hover:bg-[#ffc36f]">Request an Estimate</Link>
        </div>
      </div>
      <div className="container-shell mt-10 border-t border-[#bfd4e4] pt-6 text-xs leading-6 text-[#607d8e]">
        © {new Date().getFullYear()} {siteConfig.name}. Service availability and business details are confirmed before booking.
      </div>
    </footer>
  );
}
