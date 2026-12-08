import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: "Carpet Cleaning Idaho | Request a Free Estimate",
    template: "%s | Carpet Cleaning Idaho",
  },
  description: "Explore carpet cleaning services in Idaho and request an estimate. Service details and local availability will be confirmed before launch.",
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