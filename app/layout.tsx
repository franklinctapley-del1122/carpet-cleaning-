import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: "Idaho Carpet Care | Carpet Cleaning in Idaho",
    template: "%s | Idaho Carpet Care",
  },
  description: "Explore carpet and floor-care options for Idaho homes and businesses. Learn about available services and request an estimate.",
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
  robots: { index: false, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US">
      <body>
        {children}
      </body>
    </html>
  );
}