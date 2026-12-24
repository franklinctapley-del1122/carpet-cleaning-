import type { MetadataRoute } from "next";
import { proposedServices, serviceCities } from "@/lib/site";

const baseUrl = "https://idahocarpetcare.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const corePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/about-us/`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${baseUrl}/contact-us/`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${baseUrl}/services/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/service-areas/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/blog/`, changeFrequency: "weekly", priority: 0.75 },
    { url: `${baseUrl}/blog/how-to-get-pet-urine-smell-out-of-carpet/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/blog/how-long-does-carpet-take-to-dry-after-cleaning/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/blog/how-much-does-carpet-cleaning-cost-in-idaho/`, changeFrequency: "monthly", priority: 0.85 },
    ...proposedServices.map((service) => ({
      url: `${baseUrl}/${service.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  const cityPages: MetadataRoute.Sitemap = serviceCities.map((city) => ({
    url: `${baseUrl}/carpet-cleaning-${city.slug}-id/`,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  const serviceCityPages: MetadataRoute.Sitemap = proposedServices.flatMap((service) =>
    serviceCities
      .filter(() => true)
      .map((city) => ({
        url: `${baseUrl}/${service.slug}-${city.slug}-id/`,
        changeFrequency: "monthly" as const,
        priority: service.slug === "tile-grout-cleaning" && city.slug === "meridian" ? 0.85 : 0.6,
      })),
  );

  return [...corePages, ...cityPages, ...serviceCityPages];
}
