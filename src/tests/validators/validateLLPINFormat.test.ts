
import { describe, expect, it } from "vitest";
import { validateLLPINFormat } from "../../core/validators/validateLLPINFormat";

describe("validateLLPINFormat", () => {
  it("accepts a correctly formatted LLPIN", () => {
    expect(validateLLPINFormat("ABC-1234")).toEqual([]);
  });

  it("accepts another correctly formatted LLPIN", () => {
    expect(validateLLPINFormat("XYZ-9876")).toEqual([]);
  });

  it("rejects lowercase letters", () => {
    const issues = validateLLPINFormat("abc-1234");

    expect(issues).toHaveLength(1);
    expect(issues[0].code).toBe("INVALID_LLPIN_FORMAT");
  });

  it("rejects an invalid separator", () => {
    const issues = validateLLPINFormat("ABC_1234");

    expect(issues).toHaveLength(1);
    expect(issues[0].code).toBe("INVALID_LLPIN_FORMAT");
  });

  it("rejects an invalid alphabetic prefix", () => {
    const issues = validateLLPINFormat("AB1-1234");

    expect(issues[0].code).toBe("INVALID_LLPIN_FORMAT");
  });

  it("rejects an invalid numeric suffix", () => {
    const issues = validateLLPINFormat("ABC-12A4");

    expect(issues[0].code).toBe("INVALID_LLPIN_FORMAT");
  });

  it("rejects an input shorter than eight characters", () => {
    const issues = validateLLPINFormat("ABC-123");

    expect(issues[0].code).toBe("INVALID_LLPIN_FORMAT");
  });

  it("rejects an input longer than eight characters", () => {
    const issues = validateLLPINFormat("ABC-12345");

    expect(issues[0].code).toBe("INVALID_LLPIN_FORMAT");
  });

  it("rejects an empty string", () => {
    const issues = validateLLPINFormat("");

    expect(issues[0].code).toBe("INVALID_LLPIN_FORMAT");
  });

  it("rejects whitespace around the identifier", () => {
    const issues = validateLLPINFormat(" ABC-1234 ");

    expect(issues[0].code).toBe("INVALID_LLPIN_FORMAT");
  });

  it("returns an ERROR at the FORMAT stage for invalid input", () => {
    const issues = validateLLPINFormat("ABC_1234");

    expect(issues[0].severity).toBe("ERROR");
    expect(issues[0].stage).toBe("FORMAT");
  });
});
