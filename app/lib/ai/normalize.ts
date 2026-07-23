import { classificationArrayFields, locationFields } from "./schema";

const unknownValues = new Set(["", "unknown", "n/a", "na", "none", "null", "undefined"]);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export const normalizeCategory = (value: string) => value.trim().toLowerCase();

export const normalizeCategoryArray = (value: unknown): string[] => {
  const values = Array.isArray(value) ? value : typeof value === "string" ? [value] : [];
  const seen = new Set<string>();

  return values.reduce<string[]>((result, item) => {
    if (typeof item !== "string") return result;

    const normalized = normalizeCategory(item);
    if (!normalized || seen.has(normalized)) return result;

    seen.add(normalized);
    result.push(normalized);
    return result;
  }, []);
};

export const normalizeLocationValue = (value: unknown) => {
  if (typeof value !== "string") return "unknown";

  const normalized = normalizeCategory(value);
  return unknownValues.has(normalized) ? "unknown" : normalized;
};

export const normalizeClassificationInput = (value: unknown): unknown => {
  if (!isRecord(value)) return value;

  const location = isRecord(value.location) ? value.location : {};

  return {
    description: typeof value.description === "string" ? value.description.trim() : value.description,
    ...Object.fromEntries(classificationArrayFields.map((field) => [field, normalizeCategoryArray(value[field])])),
    location: Object.fromEntries(locationFields.map((field) => [field, normalizeLocationValue(location[field])]))
  };
};
