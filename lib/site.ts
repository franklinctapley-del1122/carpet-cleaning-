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
  { title: "Residential Carpet Cleaning", slug: "residential-carpet-cleaning", description: "Carpet cleaning for the rooms your household uses every day. Share your city, room count and carpet concerns for an estimate." },
  { title: "Commercial Carpet Cleaning", slug: "commercial-carpet-cleaning", description: "Commercial carpet cleaning for offices and business properties. Share your floor area, traffic levels and preferred service window." },
  { title: "Upholstery Cleaning", slug: "upholstery-cleaning", description: "Upholstery cleaning for fabric furniture, with the method selected according to material and care instructions." },
  { title: "Area Rug Cleaning", slug: "area-rug-cleaning", description: "Area rug cleaning based on the rug fibre, construction, condition and care requirements." },
  { title: "Pet Stain & Odor Removal", slug: "pet-stain-odor-removal", description: "Pet stain and odor treatment for carpet concerns. Results depend on stain age, fibre and how deeply contamination has travelled." },
  { title: "Tile & Grout Cleaning", slug: "tile-grout-cleaning", description: "Tile and grout cleaning to address tracked-in soil and buildup on suitable hard surfaces." },
  { title: "Hardwood Floor Cleaning", slug: "hardwood-floor-cleaning", description: "Hardwood floor cleaning options selected for the floor finish and manufacturer care guidance." },
  { title: "Carpet Protection", slug: "carpet-protection", description: "Carpet protection options to discuss after cleaning, based on carpet type and product suitability." },
] as const;