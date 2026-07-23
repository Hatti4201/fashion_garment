import { describe, expect, it } from "vitest";
import {
  ClassificationParseError,
  normalizeCategoryArray,
  normalizeLocationValue,
  parseClassificationOutput
} from "../../app/lib/ai";

const completeResponse = {
  description: "A Blue Denim Jacket with White stitching.",
  garmentTypes: [" Jacket ", "Outerwear"],
  styles: ["Streetwear", "Minimalist"],
  materials: ["Denim"],
  colors: ["Blue", "White"],
  patterns: ["Solid"],
  seasons: ["Fall", "Spring"],
  occasions: ["Casual"],
  consumerProfiles: ["Young Adult", "Urban"],
  trendNotes: ["Oversized Silhouette", "Utility-Inspired Details"],
  location: {
    continent: " Asia ",
    country: " Japan ",
    city: " Tokyo ",
    context: " Street "
  }
};

describe("parseClassificationOutput", () => {
  it("parses a complete valid response", () => {
    expect(parseClassificationOutput(JSON.stringify(completeResponse))).toEqual({
      description: "A Blue Denim Jacket with White stitching.",
      garmentTypes: ["jacket", "outerwear"],
      styles: ["streetwear", "minimalist"],
      materials: ["denim"],
      colors: ["blue", "white"],
      patterns: ["solid"],
      seasons: ["fall", "spring"],
      occasions: ["casual"],
      consumerProfiles: ["young adult", "urban"],
      trendNotes: ["oversized silhouette", "utility-inspired details"],
      location: {
        continent: "asia",
        country: "japan",
        city: "tokyo",
        context: "street"
      }
    });
  });

  it("removes Markdown JSON fences", () => {
    const parsed = parseClassificationOutput(`\`\`\`json\n${JSON.stringify(completeResponse)}\n\`\`\``);

    expect(parsed.garmentTypes).toEqual(["jacket", "outerwear"]);
  });

  it("recovers JSON with leading or trailing explanatory text", () => {
    const parsed = parseClassificationOutput(`Here is the classification:\n${JSON.stringify(completeResponse)}\nDone.`);

    expect(parsed.location.city).toBe("tokyo");
  });

  it("converts a singular string into an array", () => {
    const parsed = parseClassificationOutput(JSON.stringify({ ...completeResponse, garmentTypes: "Dress" }));

    expect(parsed.garmentTypes).toEqual(["dress"]);
  });

  it("defaults missing optional arrays to empty arrays", () => {
    const input: Record<string, unknown> = { ...completeResponse };
    delete input.garmentTypes;
    delete input.styles;

    const parsed = parseClassificationOutput(JSON.stringify(input));

    expect(parsed.garmentTypes).toEqual([]);
    expect(parsed.styles).toEqual([]);
  });

  it("converts null optional fields safely", () => {
    const parsed = parseClassificationOutput(
      JSON.stringify({ ...completeResponse, materials: null, location: { continent: null, country: null, city: null, context: null } })
    );

    expect(parsed.materials).toEqual([]);
    expect(parsed.location).toEqual({
      continent: "unknown",
      country: "unknown",
      city: "unknown",
      context: "unknown"
    });
  });

  it("trims values", () => {
    const parsed = parseClassificationOutput(JSON.stringify({ ...completeResponse, colors: [" Blue "] }));

    expect(parsed.colors).toEqual(["blue"]);
  });

  it("removes empty values", () => {
    const parsed = parseClassificationOutput(JSON.stringify({ ...completeResponse, colors: ["blue", " ", ""] }));

    expect(parsed.colors).toEqual(["blue"]);
  });

  it("removes duplicate values case-insensitively", () => {
    expect(normalizeCategoryArray(["Denim", " denim ", "DENIM", "Cotton"])).toEqual(["denim", "cotton"]);
  });

  it("normalizes category capitalization", () => {
    const parsed = parseClassificationOutput(JSON.stringify({ ...completeResponse, styles: ["StreetWear"] }));

    expect(parsed.styles).toEqual(["streetwear"]);
  });

  it("preserves description capitalization", () => {
    const parsed = parseClassificationOutput(JSON.stringify({ ...completeResponse, description: "  Crisp White Shirt.  " }));

    expect(parsed.description).toBe("Crisp White Shirt.");
  });

  it("ignores extra fields", () => {
    const parsed = parseClassificationOutput(JSON.stringify({ ...completeResponse, confidence: 0.9 }));

    expect("confidence" in parsed).toBe(false);
  });

  it("rejects malformed JSON", () => {
    expect(() => parseClassificationOutput("{not json")).toThrow(ClassificationParseError);
  });

  it("rejects a missing description", () => {
    const input: Record<string, unknown> = { ...completeResponse };
    delete input.description;

    expect(() => parseClassificationOutput(JSON.stringify(input))).toThrow(ClassificationParseError);
  });

  it("rejects an empty description", () => {
    expect(() => parseClassificationOutput(JSON.stringify({ ...completeResponse, description: "  " }))).toThrow(
      ClassificationParseError
    );
  });

  it("handles unknown location consistently", () => {
    expect([normalizeLocationValue(""), normalizeLocationValue(" N/A "), normalizeLocationValue(null)]).toEqual([
      "unknown",
      "unknown",
      "unknown"
    ]);
  });
});
