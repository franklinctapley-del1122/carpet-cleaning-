import type { MetadataRoute } from "next";
import { proposedServices } from "@/lib/site";

const baseUrl = "https://idahocarpetcare.com";

// Keep only the main pages that are currently suitable for indexing.
// City and service-city templates remain accessible, but are noindexed
// until they contain genuinely unique local information and verified coverage.
export default function sitemap(): MetadataRoute.Sitemap {
  const corePages: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/about-us/`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${baseUrl}/contact-us/`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${baseUrl}/services/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/service-areas/`, changeFrequency: "monthly", priority: 0.8 },
    ...proposedServices.map((service) => ({
      url: `${baseUrl}/${service.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  return corePages;
}
