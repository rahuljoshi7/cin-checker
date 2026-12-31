
import { describe, it, expect } from "vitest";
import { createIssue } from "../../core/errors/createIssue";
import { ISSUE_CODES } from "../../core/errors/issueCodes";

describe("createIssue", () => {
  it("creates a format error correctly", () => {
    const result = createIssue({
      code: ISSUE_CODES.INVALID_CIN_LENGTH,
      message: "CIN must contain exactly 21 characters.",
      stage: "FORMAT",
      severity: "ERROR",
    });

    expect(result).toEqual({
      code: "INVALID_CIN_LENGTH",
      message: "CIN must contain exactly 21 characters.",
      stage: "FORMAT",
      severity: "ERROR",
    });
  });

  it("creates a structural warning correctly", () => {
    const result = createIssue({
      code: ISSUE_CODES.NIC_REFERENCE_NOT_CONFIRMED,
      message: "NIC reference data is not confirmed.",
      stage: "STRUCTURAL",
      severity: "WARNING",
    });

    expect(result.severity).toBe("WARNING");
    expect(result.stage).toBe("STRUCTURAL");
  });

  it("preserves the supplied message", () => {
    const message = "The state code could not be confirmed.";

    const result = createIssue({
      code: ISSUE_CODES.STATE_REFERENCE_NOT_CONFIRMED,
      message,
      stage: "STRUCTURAL",
      severity: "WARNING",
    });

    expect(result.message).toBe(message);
  });

  it("preserves the supplied issue code", () => {
    const result = createIssue({
      code: ISSUE_CODES.INVALID_LLPIN_FORMAT,
      message: "Invalid LLPIN format.",
      stage: "FORMAT",
      severity: "ERROR",
    });

    expect(result.code).toBe(ISSUE_CODES.INVALID_LLPIN_FORMAT);
  });

  it("returns a new issue object for each call", () => {
    const options = {
      code: ISSUE_CODES.INVALID_CIN_LENGTH,
      message: "Invalid CIN length.",
      stage: "FORMAT" as const,
      severity: "ERROR" as const,
    };

    const first = createIssue(options);
    const second = createIssue(options);

    expect(first).toEqual(second);
    expect(first).not.toBe(second);
  });
});
