import type { GarmentClassification } from "./schema";

export type ClassifyImageInput = {
  image: Uint8Array;
  mimeType: string;
};

export type ClassifyImageResult = {
  classification: GarmentClassification;
  rawOutput: string;
  model: string;
};

export type GarmentClassifier = {
  classifyImage(input: ClassifyImageInput): Promise<ClassifyImageResult>;
};
