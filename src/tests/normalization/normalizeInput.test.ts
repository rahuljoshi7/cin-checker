
import { describe, expect, it } from "vitest";
import { normalizeInput } from "../../core/normalization/normalizeInput";

describe("normalizeInput", () => {
  it("returns an empty array for empty input", () => {
    expect(normalizeInput("")).toEqual([]);
  });

  it("skips blank lines", () => {
    const input = "\n   \n\t\n";

    expect(normalizeInput(input)).toEqual([]);
  });

  it("trims whitespace and converts identifiers to uppercase", () => {
    const input = "  l12345mh2020plc000001  ";

    expect(normalizeInput(input)).toEqual([
      {
        originalInput: "  l12345mh2020plc000001  ",
        normalizedInput: "L12345MH2020PLC000001",
        lineNumber: 1,
      },
    ]);
  });

  it("preserves original line numbers when blank lines exist", () => {
    const input =
      "L12345MH2020PLC000001\n\n   \nU12345MH2021PTC000002";

    expect(normalizeInput(input)).toEqual([
      {
        originalInput: "L12345MH2020PLC000001",
        normalizedInput: "L12345MH2020PLC000001",
        lineNumber: 1,
      },
      {
        originalInput: "U12345MH2021PTC000002",
        normalizedInput: "U12345MH2021PTC000002",
        lineNumber: 4,
      },
    ]);
  });

  it("preserves duplicate identifiers as separate entries", () => {
    const input =
      "L12345MH2020PLC000001\nL12345MH2020PLC000001";

    const result = normalizeInput(input);

    expect(result).toHaveLength(2);
    expect(result[0].normalizedInput).toBe(
      result[1].normalizedInput
    );
    expect(result[0].lineNumber).toBe(1);
    expect(result[1].lineNumber).toBe(2);
  });

  it("preserves the original order of identifiers", () => {
    const input =
      "L12345MH2020PLC000001\nU12345MH2021PTC000002\nABC-1234";

    const result = normalizeInput(input);

    expect(result.map((entry) => entry.normalizedInput)).toEqual([
      "L12345MH2020PLC000001",
      "U12345MH2021PTC000002",
      "ABC-1234",
    ]);
  });

  it("supports Windows CRLF line endings", () => {
    const input =
      "L12345MH2020PLC000001\r\nU12345MH2021PTC000002";

    const result = normalizeInput(input);

    expect(result).toHaveLength(2);
    expect(result[1].lineNumber).toBe(2);
  });

  it("supports standalone carriage return line endings", () => {
    const input = "ABC-1234\rXYZ-5678";

    const result = normalizeInput(input);

    expect(result).toHaveLength(2);
    expect(result[0].lineNumber).toBe(1);
    expect(result[1].lineNumber).toBe(2);
  });

  it("preserves original whitespace while normalizing the value", () => {
    const input = "\t abc-1234   ";

    const result = normalizeInput(input);

    expect(result[0].originalInput).toBe("\t abc-1234   ");
    expect(result[0].normalizedInput).toBe("ABC-1234");
  });
});
