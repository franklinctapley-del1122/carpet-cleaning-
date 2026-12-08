import type { MetadataRoute } from "next";
import { proposedServices, siteConfig } from "@/lib/site";

const baseUrl = "https://idahocarpetcare.com";

// Keep the initial sitemap focused on core pages with substantive service content.
// City and service-city landing pages stay out until their coverage and unique local proof are verified.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...proposedServices.map((service) => ({
      url: `${baseUrl}/${service.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
