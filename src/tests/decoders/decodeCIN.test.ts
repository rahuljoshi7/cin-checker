
import { describe, it, expect } from "vitest";
import { decodeCIN } from "../../core/decoders/decodeCIN";
import type { ParsedCINSegments } from "../../core/parsing/parseCIN";

describe("decodeCIN", () => {
  const validSegments: ParsedCINSegments = {
    listingIndicator: "L",
    industryCode: "12345",
    stateCode: "MH",
    incorporationYear: "2020",
    companyTypeCode: "PLC",
    registrationNumber: "123456",
  };

  it("decodes a listed company correctly", () => {
    const result = decodeCIN(validSegments);

    expect(result).not.toBeNull();
    expect(result?.listingIndicator).toBe("L");
    expect(result?.listingStatus).toBe("LISTED");
  });

  it("decodes an unlisted company correctly", () => {
    const result = decodeCIN({
      ...validSegments,
      listingIndicator: "U",
    });

    expect(result?.listingIndicator).toBe("U");
    expect(result?.listingStatus).toBe("UNLISTED");
  });

  it("preserves the industry code", () => {
    const result = decodeCIN(validSegments);

    expect(result?.industryCode).toBe("12345");
  });

  it("preserves the state code", () => {
    const result = decodeCIN(validSegments);

    expect(result?.stateCode).toBe("MH");
  });

  it("converts incorporation year into a number", () => {
    const result = decodeCIN(validSegments);

    expect(result?.incorporationYear).toBe(2020);
    expect(typeof result?.incorporationYear).toBe("number");
  });

  it("preserves the company type code", () => {
    const result = decodeCIN(validSegments);

    expect(result?.companyTypeCode).toBe("PLC");
  });

  it("preserves the registration number", () => {
    const result = decodeCIN(validSegments);

    expect(result?.registrationNumber).toBe("123456");
  });

  it("returns null for an invalid listing indicator", () => {
    const result = decodeCIN({
      ...validSegments,
      listingIndicator: "X",
    });

    expect(result).toBeNull();
  });

  it("returns null for an invalid incorporation year", () => {
    const result = decodeCIN({
      ...validSegments,
      incorporationYear: "20AB",
    });

    expect(result).toBeNull();
  });

  it("returns null for year 0000", () => {
    const result = decodeCIN({
      ...validSegments,
      incorporationYear: "0000",
    });

    expect(result).toBeNull();
  });
});
