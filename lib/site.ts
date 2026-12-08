export const siteConfig = {
  // Replace these temporary values with the real business details before launch.
  name: "Idaho Carpet Care",
  shortName: "Idaho Carpet Care",
  phone: "",
  email: "",
  domain: "", // Set after the domain is purchased and connected.
  plannedDomain: "https://idahocarpetcare.com",
  serviceArea: "Idaho",
  estimateUrl: "#estimate",
};

export const proposedServices = [
  { title: "Residential Carpet Cleaning", slug: "residential-carpet-cleaning", description: "A refreshed feel for the rooms your household uses every day." },
  { title: "Commercial Carpet Cleaning", slug: "commercial-carpet-cleaning", description: "Carpet care planned around the needs of your workplace." },
  { title: "Upholstery Cleaning", slug: "upholstery-cleaning", description: "Care for the upholstered furniture that makes a space feel like home." },
  { title: "Area Rug Cleaning", slug: "area-rug-cleaning", description: "Thoughtful cleaning for the rugs that bring a room together." },
  { title: "Pet Stain & Odor Removal", slug: "pet-stain-odor-removal", description: "Targeted attention for common pet-related carpet concerns." },
  { title: "Tile & Grout Cleaning", slug: "tile-grout-cleaning", description: "A deeper clean for hard surfaces and grout lines." },
  { title: "Hardwood Floor Cleaning", slug: "hardwood-floor-cleaning", description: "Floor-care options for the surfaces in your home or business." },
  { title: "Carpet Protection", slug: "carpet-protection", description: "Ask about options that help protect carpet after cleaning." },
] as const;