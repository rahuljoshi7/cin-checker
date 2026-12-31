
import { describe, expect, it } from "vitest";
import { detectIdentifier } from "../../core/detection/detectIdentifier";

describe("detectIdentifier", () => {
  it("detects a 21-character identifier as a CIN candidate", () => {
    const input = "L12345MH2020PLC000001";

    expect(input.length).toBe(21);
    expect(detectIdentifier(input)).toBe("CIN");
  });

  it("detects an 8-character identifier as an LLPIN candidate", () => {
    const input = "ABC-1234";

    expect(input.length).toBe(8);
    expect(detectIdentifier(input)).toBe("LLPIN");
  });

  it("detects an 8-character malformed identifier as an LLPIN candidate", () => {
    const input = "12345678";

    expect(detectIdentifier(input)).toBe("LLPIN");
  });

  it("returns UNKNOWN for a 6-character identifier", () => {
    expect(detectIdentifier("ABC123")).toBe("UNKNOWN");
  });

  it("returns UNKNOWN for a 20-character identifier", () => {
    expect(detectIdentifier("L12345MH2020PLC00000")).toBe("UNKNOWN");
  });

  it("returns UNKNOWN for a 22-character identifier", () => {
    expect(detectIdentifier("L12345MH2020PLC000001X")).toBe("UNKNOWN");
  });

  it("returns UNKNOWN for an empty string", () => {
    expect(detectIdentifier("")).toBe("UNKNOWN");
  });

  it("does not trim whitespace automatically", () => {
    expect(detectIdentifier(" ABC-1234 ")).toBe("UNKNOWN");
  });
});
