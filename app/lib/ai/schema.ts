import { z } from "zod";

export const classificationArrayFields = [
  "garmentTypes",
  "styles",
  "materials",
  "colors",
  "patterns",
  "seasons",
  "occasions",
  "consumerProfiles",
  "trendNotes"
] as const;

export const locationFields = ["continent", "country", "city", "context"] as const;

export const garmentClassificationSchema = z.object({
  description: z.string().trim().min(1, "description is required"),
  garmentTypes: z.array(z.string()),
  styles: z.array(z.string()),
  materials: z.array(z.string()),
  colors: z.array(z.string()),
  patterns: z.array(z.string()),
  seasons: z.array(z.string()),
  occasions: z.array(z.string()),
  consumerProfiles: z.array(z.string()),
  trendNotes: z.array(z.string()),
  location: z.object({
    continent: z.string(),
    country: z.string(),
    city: z.string(),
    context: z.string()
  })
});

export type ClassificationArrayField = (typeof classificationArrayFields)[number];
export type GarmentClassification = z.infer<typeof garmentClassificationSchema>;
