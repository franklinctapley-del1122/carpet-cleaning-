import type { MetadataRoute } from "next";
import { proposedServices, serviceCities, priorityServiceCitySet } from "@/lib/site";

const baseUrl = "https://idahocarpetcare.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const corePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "monthly", priority: 1 },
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

  const cityPages: MetadataRoute.Sitemap = serviceCities.map((city) => ({
    url: `${baseUrl}/carpet-cleaning-${city.slug}-id/`,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  const serviceCityPages: MetadataRoute.Sitemap = proposedServices.flatMap((service) =>
    serviceCities
      .filter((city) => priorityServiceCitySet.has(`${service.slug}-${city.slug}-id`))
      .map((city) => ({
        url: `${baseUrl}/${service.slug}-${city.slug}-id/`,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
  );

  return [...corePages, ...cityPages, ...serviceCityPages];
}
