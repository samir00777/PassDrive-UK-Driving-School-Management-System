import { describe, expect, it } from "vitest";
import { checkPostcodeCoverage } from "@/data/areas";
import { extractOutwardCode, isValidUkPostcode } from "@/lib/validation";

describe("UK postcode validation and coverage lookup", () => {
  it("validates standard UK postcodes", () => {
    expect(isValidUkPostcode("SW1A 1AA")).toBe(true);
    expect(isValidUkPostcode("sw1a1aa")).toBe(true);
    expect(isValidUkPostcode("KT1 2EE")).toBe(true);
    expect(isValidUkPostcode("INVALID")).toBe(false);
    expect(isValidUkPostcode("12345")).toBe(false);
  });

  it("extracts outward code from full postcodes and outward inputs", () => {
    expect(extractOutwardCode("SW1A 1AA")).toBe("SW1A");
    expect(extractOutwardCode("kt1 2ee")).toBe("KT1");
    expect(extractOutwardCode("SE10")).toBe("SE10");
  });

  it("identifies covered vs uncovered UK areas", () => {
    const covered = checkPostcodeCoverage("SW1A 1AA");
    expect(covered).not.toBeNull();
    expect(covered?.covered).toBe(true);
    expect(covered?.outwardCode).toBe("SW1A");
    expect(covered?.region?.region).toBe("Central & West London");

    const uncovered = checkPostcodeCoverage("EH1 1YZ");
    expect(uncovered).not.toBeNull();
    expect(uncovered?.covered).toBe(false);
    expect(uncovered?.outwardCode).toBe("EH1");
  });
});
