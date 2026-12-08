import type { Metadata } from "next";
import "./globals.css";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://idahocarpetcare.com"),
  alternates: { canonical: "/" },
  title: {
    default: "Idaho Carpet Care | Carpet & Floor Cleaning Services in Idaho",
    template: "%s | Idaho Carpet Care",
  },
  description: "Carpet cleaning in Idaho for homes and businesses. Explore rug, upholstery, pet stain and floor-care services from Idaho Carpet Care. Request an estimate.",
  verification: {
    google: "53UspRllc2tdTE3YKd6YZlK5RmvQl-nTB1zW-kGRe_8",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Idaho Carpet Care",
    title: "Idaho Carpet Care | Carpet Cleaning in Idaho",
    description: "Explore carpet and floor-care options for Idaho homes and businesses. Learn about available services and request an estimate.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Idaho Carpet Care | Carpet Cleaning in Idaho",
    description: "Explore carpet and floor-care options for Idaho homes and businesses. Learn about available services and request an estimate.",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US">
      <body>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}