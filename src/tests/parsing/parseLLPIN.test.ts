
import { describe, expect, it } from "vitest";
import { parseLLPIN } from "../../core/parsing/parseLLPIN";

describe("parseLLPIN", () => {
  it("extracts all LLPIN segments correctly", () => {
    const result = parseLLPIN("ABC-1234");

    expect(result).toEqual({
      normalizedInput: "ABC-1234",
      prefix: "ABC",
      separator: "-",
      suffix: "1234",
    });
  });

  it("extracts a different valid-looking LLPIN", () => {
    const result = parseLLPIN("XYZ-9876");

    expect(result).toEqual({
      normalizedInput: "XYZ-9876",
      prefix: "XYZ",
      separator: "-",
      suffix: "9876",
    });
  });

  it("preserves lowercase characters without converting them", () => {
    const result = parseLLPIN("abc-1234");

    expect(result?.prefix).toBe("abc");
    expect(result?.normalizedInput).toBe("abc-1234");
  });

  it("extracts raw segments without validating the prefix or suffix", () => {
    const result = parseLLPIN("12345678");

    expect(result).toEqual({
      normalizedInput: "12345678",
      prefix: "123",
      separator: "4",
      suffix: "5678",
    });
  });

  it("preserves an invalid separator for later validation", () => {
    const result = parseLLPIN("ABC_1234");

    expect(result?.separator).toBe("_");
  });

  it("extracts segments from an eight-character input without a hyphen", () => {
    const result = parseLLPIN("ABC12345");

    expect(result).toEqual({
      normalizedInput: "ABC12345",
      prefix: "ABC",
      separator: "1",
      suffix: "2345",
    });
  });

  it("returns null for a seven-character input", () => {
    expect(parseLLPIN("ABC-123")).toBeNull();
  });

  it("returns null for a nine-character input", () => {
    expect(parseLLPIN("ABC-12345")).toBeNull();
  });

  it("returns null for an empty string", () => {
    expect(parseLLPIN("")).toBeNull();
  });

  it("does not trim whitespace automatically", () => {
    expect(parseLLPIN(" ABC-1234")).toBeNull();
  });
});
