import { normalizeClassificationInput } from "./normalize";
import { garmentClassificationSchema, type GarmentClassification } from "./schema";

export class ClassificationParseError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "ClassificationParseError";
  }
}

export const extractJsonObject = (rawOutput: string) => {
  const fenced = rawOutput.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fenced?.[1]) return fenced[1].trim();

  const trimmed = rawOutput.trim();
  if (trimmed.startsWith("{") && trimmed.endsWith("}")) return trimmed;

  const start = rawOutput.indexOf("{");
  if (start === -1) return trimmed;

  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let index = start; index < rawOutput.length; index += 1) {
    const char = rawOutput[index];

    if (escaped) {
      escaped = false;
      continue;
    }

    if (char === "\\") {
      escaped = true;
      continue;
    }

    if (char === "\"") {
      inString = !inString;
      continue;
    }

    if (inString) continue;
    if (char === "{") depth += 1;
    if (char === "}") depth -= 1;
    if (depth === 0) return rawOutput.slice(start, index + 1).trim();
  }

  return trimmed;
};

export const parseClassificationOutput = (rawOutput: string): GarmentClassification => {
  let parsed: unknown;

  try {
    parsed = JSON.parse(extractJsonObject(rawOutput));
  } catch (error) {
    throw new ClassificationParseError("Model output did not contain valid JSON.", { cause: error });
  }

  const result = garmentClassificationSchema.safeParse(normalizeClassificationInput(parsed));
  if (!result.success) {
    throw new ClassificationParseError(result.error.errors.map((error) => error.message).join("; ") || "Invalid classification output.", {
      cause: result.error
    });
  }

  return result.data;
};
