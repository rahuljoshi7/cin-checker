
import { describe, it, expect } from "vitest";

import { processIdentifierBatch } from "../core/processIdentifierBatch";

describe("processIdentifierBatch", () => {
  it("processes multiple identifiers", () => {
    const input = [
      "L12345MH2020PLC123456",
      "ABC-1234",
      "U12345DL2019PTC123456",
    ].join("\n");

    const result = processIdentifierBatch(input);

    expect(result.results).toHaveLength(3);
    expect(result.batchIssues).toHaveLength(0);
  });

  it("preserves the original processing order", () => {
    const input = [
      "L12345MH2020PLC123456",
      "ABC-1234",
      "U12345DL2019PTC123456",
    ].join("\n");

    const result = processIdentifierBatch(input);

    expect(
      result.results.map((entry) => entry.normalizedInput)
    ).toEqual([
      "L12345MH2020PLC123456",
      "ABC-1234",
      "U12345DL2019PTC123456",
    ]);
  });

  it("skips blank lines", () => {
    const input = [
      "L12345MH2020PLC123456",
      "",
      "ABC-1234",
      "   ",
      "U12345DL2019PTC123456",
    ].join("\n");

    const result = processIdentifierBatch(input);

    expect(result.results).toHaveLength(3);
  });

  it("preserves duplicate identifiers as separate results", () => {
    const duplicate = "L12345MH2020PLC123456";

    const input = [
      duplicate,
      "ABC-1234",
      duplicate,
    ].join("\n");

    const result = processIdentifierBatch(input);

    expect(result.results).toHaveLength(3);

    expect(
      result.results[0].normalizedInput
    ).toBe(duplicate);

    expect(
      result.results[2].normalizedInput
    ).toBe(duplicate);

    expect(result.results[0]).not.toBe(result.results[2]);
  });

  it("preserves original line numbers", () => {
    const input = [
      "L12345MH2020PLC123456",
      "",
      "ABC-1234",
      "   ",
      "U12345DL2019PTC123456",
    ].join("\n");

    const result = processIdentifierBatch(input);

    expect(
      result.results.map((entry) => entry.lineNumber)
    ).toEqual([1, 3, 5]);
  });

  it("returns EMPTY_INPUT for an empty string", () => {
    const result = processIdentifierBatch("");

    expect(result.results).toHaveLength(0);
    expect(result.batchIssues).toHaveLength(1);

    expect(result.batchIssues[0].code).toBe("EMPTY_INPUT");
    expect(result.batchIssues[0].severity).toBe("ERROR");
  });

  it("returns EMPTY_INPUT for whitespace-only input", () => {
    const result = processIdentifierBatch("   \n  \n\t");

    expect(result.results).toHaveLength(0);
    expect(result.batchIssues[0].code).toBe("EMPTY_INPUT");
  });

  it("processes exactly 1,000 identifiers", () => {
    const input = Array.from(
      { length: 1000 },
      () => "ABC-1234"
    ).join("\n");

    const result = processIdentifierBatch(input);

    expect(result.results).toHaveLength(1000);
    expect(result.batchIssues).toHaveLength(0);
  });

  it("processes only 1,000 entries when 1,001 are supplied", () => {
    const input = Array.from(
      { length: 1001 },
      () => "ABC-1234"
    ).join("\n");

    const result = processIdentifierBatch(input);

    expect(result.results).toHaveLength(1000);
    expect(result.batchIssues).toHaveLength(1);

    expect(result.batchIssues[0].code).toBe(
      "ENTRY_LIMIT_EXCEEDED"
    );

    expect(result.batchIssues[0].severity).toBe("ERROR");
  });

  it("processes only the first 1,000 entries from 1,250", () => {
    const input = Array.from(
      { length: 1250 },
      (_, index) => `ENTRY${index + 1}`
    ).join("\n");

    const result = processIdentifierBatch(input);

    expect(result.results).toHaveLength(1000);
    expect(result.batchIssues).toHaveLength(1);

    expect(result.results[0].normalizedInput).toBe("ENTRY1");
    expect(result.results[999].normalizedInput).toBe("ENTRY1000");
  });

  it("handles mixed CIN, LLPIN and unknown candidates", () => {
    const input = [
      "L12345MH2020PLC123456",
      "ABC-1234",
      "UNKNOWN123",
    ].join("\n");

    const result = processIdentifierBatch(input);

    expect(
      result.results.map((entry) => entry.identifierType)
    ).toEqual(["CIN", "LLPIN", "UNKNOWN"]);

    expect(
      result.results.map((entry) => entry.status)
    ).toEqual(["VALID", "VALID", "INVALID"]);
  });

  it("keeps MCA verification unchecked for every result", () => {
    const input = [
      "L12345MH2020PLC123456",
      "ABC-1234",
    ].join("\n");

    const result = processIdentifierBatch(input);

    expect(
      result.results.every(
        (entry) => entry.verification.status === "NOT_CHECKED"
      )
    ).toBe(true);
  });
});
