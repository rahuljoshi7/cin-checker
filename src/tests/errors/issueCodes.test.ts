
import { describe, it, expect } from "vitest";
import { ISSUE_CODES } from "../../core/errors/issueCodes";

describe("ISSUE_CODES", () => {
  it("contains the expected CIN format issue codes", () => {
    expect(ISSUE_CODES.INVALID_CIN_LENGTH).toBe("INVALID_CIN_LENGTH");
    expect(ISSUE_CODES.INVALID_LISTING_CODE).toBe("INVALID_LISTING_CODE");
    expect(ISSUE_CODES.INVALID_INDUSTRY_FORMAT).toBe("INVALID_INDUSTRY_FORMAT");
    expect(ISSUE_CODES.INVALID_STATE_FORMAT).toBe("INVALID_STATE_FORMAT");
    expect(ISSUE_CODES.INVALID_YEAR_FORMAT).toBe("INVALID_YEAR_FORMAT");
    expect(ISSUE_CODES.INVALID_YEAR_VALUE).toBe("INVALID_YEAR_VALUE");
    expect(ISSUE_CODES.FUTURE_INCORPORATION_YEAR).toBe("FUTURE_INCORPORATION_YEAR");
    expect(ISSUE_CODES.INVALID_COMPANY_TYPE_FORMAT).toBe("INVALID_COMPANY_TYPE_FORMAT");
    expect(ISSUE_CODES.INVALID_REGISTRATION_FORMAT).toBe("INVALID_REGISTRATION_FORMAT");
  });

  it("contains the LLPIN format issue code", () => {
    expect(ISSUE_CODES.INVALID_LLPIN_FORMAT).toBe("INVALID_LLPIN_FORMAT");
  });

  it("contains the structural reference issue codes", () => {
    expect(ISSUE_CODES.NIC_REFERENCE_NOT_CONFIRMED).toBe("NIC_REFERENCE_NOT_CONFIRMED");
    expect(ISSUE_CODES.STATE_REFERENCE_NOT_CONFIRMED).toBe("STATE_REFERENCE_NOT_CONFIRMED");
    expect(ISSUE_CODES.COMPANY_TYPE_REFERENCE_NOT_CONFIRMED).toBe(
      "COMPANY_TYPE_REFERENCE_NOT_CONFIRMED"
    );
  });

  it("contains the unknown identifier issue code", () => {
    expect(ISSUE_CODES.UNKNOWN_IDENTIFIER_TYPE).toBe(
      "UNKNOWN_IDENTIFIER_TYPE"
    );
  });

  it("contains the empty input issue code", () => {
    expect(ISSUE_CODES.EMPTY_INPUT).toBe("EMPTY_INPUT");
  });

  it("contains the entry limit exceeded issue code", () => {
    expect(ISSUE_CODES.ENTRY_LIMIT_EXCEEDED).toBe(
      "ENTRY_LIMIT_EXCEEDED"
    );
  });

  it("contains no duplicate issue-code values", () => {
    const values = Object.values(ISSUE_CODES);
    expect(new Set(values).size).toBe(values.length);
  });

  it("contains exactly 16 registered issue codes", () => {
    expect(Object.keys(ISSUE_CODES)).toHaveLength(16);
  });
});
