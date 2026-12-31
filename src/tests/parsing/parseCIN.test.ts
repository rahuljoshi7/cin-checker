
import { describe, expect, it } from "vitest";
import { parseCIN } from "../../core/parsing/parseCIN";

describe("parseCIN", () => {
  it("extracts all six CIN segments correctly", () => {
    const result = parseCIN("L12345MH2020PLC000001");

    expect(result).toEqual({
      listingIndicator: "L",
      industryCode: "12345",
      stateCode: "MH",
      incorporationYear: "2020",
      companyTypeCode: "PLC",
      registrationNumber: "000001",
    });
  });

  it("extracts U as the raw listing indicator", () => {
    const result = parseCIN("U12345MH2020PTC000002");

    expect(result?.listingIndicator).toBe("U");
  });

  it("preserves leading zeroes in numeric segments", () => {
    const result = parseCIN("L00123MH2020PLC000007");

    expect(result?.industryCode).toBe("00123");
    expect(result?.registrationNumber).toBe("000007");
  });

  it("preserves the incorporation year as a string", () => {
    const result = parseCIN("L12345MH2020PLC000001");

    expect(result?.incorporationYear).toBe("2020");
    expect(typeof result?.incorporationYear).toBe("string");
  });

  it("extracts raw characters without validating them", () => {
    const result = parseCIN("X12A45M12020pLc00A001");

    expect(result).toEqual({
      listingIndicator: "X",
      industryCode: "12A45",
      stateCode: "M1",
      incorporationYear: "2020",
      companyTypeCode: "pLc",
      registrationNumber: "00A001",
    });
  });

  it("returns null for a 20-character input", () => {
    expect(parseCIN("L12345MH2020PLC00000")).toBeNull();
  });

  it("returns null for a 22-character input", () => {
    expect(parseCIN("L12345MH2020PLC000001X")).toBeNull();
  });

  it("returns null for an empty string", () => {
    expect(parseCIN("")).toBeNull();
  });

  it("does not trim whitespace automatically", () => {
    expect(parseCIN(" L12345MH2020PLC000001")).toBeNull();
  });
});
