
import { describe, it, expect } from "vitest";
import { processIdentifier } from "../core/processIdentifier";

describe("processIdentifier", () => {
  it("processes a valid-format CIN candidate", () => {
    const result = processIdentifier({
      originalInput: "L12345MH2020PLC123456",
      normalizedInput: "L12345MH2020PLC123456",
      lineNumber: 1,
    });

    expect(result.identifierType).toBe("CIN");
    expect(result.pipeline.format).toBe("PASS");
    expect(result.pipeline.structural).toBe("PASS");
    expect(result.status).toBe("VALID");
  });

  it("decodes a CIN candidate after successful format validation", () => {
    const result = processIdentifier({
      originalInput: "L12345MH2020PLC123456",
      normalizedInput: "L12345MH2020PLC123456",
      lineNumber: 1,
    });

    if (result.identifierType !== "CIN") {
      throw new Error("Expected CIN result.");
    }

    expect(result.decodedData?.listingStatus).toBe("LISTED");
    expect(result.decodedData?.incorporationYear).toBe(2020);
  });

  it("runs structural validation when format has warnings only", () => {
    const futureYear = String(new Date().getFullYear() + 1);

    const cin = `L12345MH${futureYear}PLC123456`;

    const result = processIdentifier({
      originalInput: cin,
      normalizedInput: cin,
      lineNumber: 1,
    });

    expect(result.pipeline.format).toBe("PASS");
    expect(result.pipeline.structural).toBe("PASS");
    expect(result.warnings.length).toBeGreaterThan(0);
    expect(result.status).toBe("VALID");
  });

  it("does not run structural validation when CIN format has errors", () => {
    const result = processIdentifier({
      originalInput: "X12345MH2020PLC123456",
      normalizedInput: "X12345MH2020PLC123456",
      lineNumber: 1,
    });

    expect(result.status).toBe("INVALID");
    expect(result.pipeline.format).toBe("FAIL");
    expect(result.pipeline.structural).toBe("NOT_RUN");
  });

  it("does not include decoded data for a format-invalid CIN", () => {
    const result = processIdentifier({
      originalInput: "X12345MH2020PLC123456",
      normalizedInput: "X12345MH2020PLC123456",
      lineNumber: 1,
    });

    if (result.identifierType !== "CIN") {
      throw new Error("Expected CIN result.");
    }

    expect(result.decodedData).toBeUndefined();
  });

  it("processes a valid-format LLPIN candidate", () => {
    const result = processIdentifier({
      originalInput: "ABC-1234",
      normalizedInput: "ABC-1234",
      lineNumber: 2,
    });

    expect(result.identifierType).toBe("LLPIN");
    expect(result.status).toBe("VALID");
    expect(result.pipeline.format).toBe("PASS");
    expect(result.pipeline.structural).toBe("NOT_RUN");
  });

  it("rejects an invalid-format LLPIN candidate", () => {
    const result = processIdentifier({
      originalInput: "AB1-1234",
      normalizedInput: "AB1-1234",
      lineNumber: 3,
    });

    expect(result.identifierType).toBe("LLPIN");
    expect(result.status).toBe("INVALID");
    expect(result.pipeline.format).toBe("FAIL");
  });

  it("returns an invalid result for an unknown candidate", () => {
    const result = processIdentifier({
      originalInput: "UNKNOWN123",
      normalizedInput: "UNKNOWN123",
      lineNumber: 4,
    });

    expect(result.identifierType).toBe("UNKNOWN");
    expect(result.status).toBe("INVALID");
    expect(result.pipeline.format).toBe("NOT_RUN");
    expect(result.issues[0]?.code).toBe("UNKNOWN_IDENTIFIER_TYPE");
  });

  it("preserves the original input and line number", () => {
    const result = processIdentifier({
      originalInput: "  ABC-1234  ",
      normalizedInput: "ABC-1234",
      lineNumber: 8,
    });

    expect(result.originalInput).toBe("  ABC-1234  ");
    expect(result.normalizedInput).toBe("ABC-1234");
    expect(result.lineNumber).toBe(8);
  });

  it("does not claim MCA registry verification", () => {
    const result = processIdentifier({
      originalInput: "ABC-1234",
      normalizedInput: "ABC-1234",
      lineNumber: 1,
    });

    expect(result.verification.status).toBe("NOT_CHECKED");
  });
});
