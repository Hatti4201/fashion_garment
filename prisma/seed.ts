import { PrismaClient, type ClassificationStatus } from "@prisma/client";

const prisma = new PrismaClient();

const list = (values: string[]) => JSON.stringify(values);

const records = [
  {
    imagePath: "/uploads/seed-denim-jacket.jpg",
    originalFilename: "seed-denim-jacket.jpg",
    description: "Oversized blue denim jacket styled for casual streetwear layering.",
    garmentTypes: list(["jacket", "outerwear"]),
    styles: list(["streetwear", "casual"]),
    materials: list(["denim", "cotton"]),
    colors: list(["blue", "white"]),
    patterns: list(["solid"]),
    seasons: list(["spring", "fall"]),
    occasions: list(["casual"]),
    consumerProfiles: list(["young adult", "urban"]),
    trendNotes: list(["oversized silhouette", "utility pockets"]),
    continent: "asia",
    country: "japan",
    city: "tokyo",
    locationContext: "street",
    designer: "market research",
    capturedAt: new Date("2026-04-12"),
    designerTags: list(["denim", "street reference"]),
    designerNotes: "Strong everyday outerwear reference.",
    aiModel: "seed-data",
    aiRawOutput: "{}",
    classificationStatus: "completed" as ClassificationStatus
  },
  {
    imagePath: "/uploads/seed-linen-dress.jpg",
    originalFilename: "seed-linen-dress.jpg",
    description: "Light linen midi dress with relaxed summer resort styling.",
    garmentTypes: list(["dress"]),
    styles: list(["resort", "minimalist"]),
    materials: list(["linen"]),
    colors: list(["white", "beige"]),
    patterns: list(["solid"]),
    seasons: list(["summer"]),
    occasions: list(["vacation", "casual"]),
    consumerProfiles: list(["adult", "resort shopper"]),
    trendNotes: list(["breathable natural fabric"]),
    continent: "europe",
    country: "greece",
    city: "athens",
    locationContext: "retail",
    designer: "studio team",
    capturedAt: new Date("2025-07-03"),
    designerTags: list(["linen", "summer"]),
    designerNotes: "Useful for warm weather capsule planning.",
    aiModel: "seed-data",
    aiRawOutput: "{}",
    classificationStatus: "completed" as ClassificationStatus
  },
  {
    imagePath: "/uploads/seed-leather-trouser.jpg",
    originalFilename: "seed-leather-trouser.jpg",
    description: "Black leather trousers with eveningwear styling and a slim silhouette.",
    garmentTypes: list(["trousers"]),
    styles: list(["evening", "modern"]),
    materials: list(["leather"]),
    colors: list(["black"]),
    patterns: list(["solid"]),
    seasons: list(["fall", "winter"]),
    occasions: list(["evening", "party"]),
    consumerProfiles: list(["adult", "fashion forward"]),
    trendNotes: list(["sleek finish", "day-to-night styling"]),
    continent: "north america",
    country: "united states",
    city: "new york",
    locationContext: "showroom",
    designer: "trend scout",
    capturedAt: new Date("2026-01-18"),
    designerTags: list(["leather", "night out"]),
    aiModel: "seed-data",
    aiRawOutput: "{}",
    classificationStatus: "completed" as ClassificationStatus
  },
  {
    imagePath: "/uploads/seed-embroidered-blouse.jpg",
    originalFilename: "seed-embroidered-blouse.jpg",
    description: "Cotton blouse with embroidered neckline inspired by artisan market details.",
    garmentTypes: list(["blouse", "top"]),
    styles: list(["artisan", "bohemian"]),
    materials: list(["cotton"]),
    colors: list(["cream", "red"]),
    patterns: list(["embroidered"]),
    seasons: list(["spring", "summer"]),
    occasions: list(["casual", "market"]),
    consumerProfiles: list(["adult", "craft focused"]),
    trendNotes: list(["embroidered neckline", "handcrafted detail"]),
    continent: "south america",
    country: "peru",
    city: "cusco",
    locationContext: "artisan market",
    designer: "field research",
    capturedAt: new Date("2025-11-09"),
    designerTags: list(["embroidery", "market"]),
    designerObservations: "Neckline detail is the key takeaway.",
    aiModel: "seed-data",
    aiRawOutput: "{}",
    classificationStatus: "completed" as ClassificationStatus
  },
  {
    imagePath: "/uploads/seed-raincoat.jpg",
    originalFilename: "seed-raincoat.jpg",
    description: "Technical raincoat with utility styling and weather-ready construction.",
    garmentTypes: list(["coat", "outerwear"]),
    styles: list(["utility", "technical"]),
    materials: list(["nylon"]),
    colors: list(["green", "black"]),
    patterns: list(["solid"]),
    seasons: list(["fall", "winter"]),
    occasions: list(["commute", "outdoor"]),
    consumerProfiles: list(["urban", "commuter"]),
    trendNotes: list(["weather protective", "functional details"]),
    continent: "europe",
    country: "united kingdom",
    city: "london",
    locationContext: "street",
    designer: "retail walk",
    capturedAt: new Date("2026-02-22"),
    designerTags: list(["rainwear", "utility"]),
    aiModel: "seed-data",
    aiRawOutput: "{}",
    classificationStatus: "completed" as ClassificationStatus
  }
];

async function main() {
  await prisma.garmentImage.deleteMany();
  await prisma.garmentImage.createMany({ data: records });
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error: unknown) => {
    console.error(error);
    process.exit(1);
  });
