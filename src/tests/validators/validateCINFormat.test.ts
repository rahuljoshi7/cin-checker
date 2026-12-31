
import { describe, expect, it } from "vitest";
import { validateCINFormat } from "../../core/validators/validateCINFormat";

describe("validateCINFormat", () => {
  const createCIN = (
    listing = "L",
    industry = "12345",
    state = "MH",
    year = "2020",
    companyType = "PLC",
    registration = "000001"
  ) => `${listing}${industry}${state}${year}${companyType}${registration}`;

  it("returns no issues for a correctly formatted CIN", () => {
    expect(validateCINFormat(createCIN())).toEqual([]);
  });

  it("returns INVALID_CIN_LENGTH for an input shorter than 21 characters", () => {
    const issues = validateCINFormat("L12345MH2020PLC00000");

    expect(issues).toHaveLength(1);
    expect(issues[0].code).toBe("INVALID_CIN_LENGTH");
    expect(issues[0].severity).toBe("ERROR");
  });

  it("returns INVALID_CIN_LENGTH for an input longer than 21 characters", () => {
    const issues = validateCINFormat("L12345MH2020PLC000001X");

    expect(issues).toHaveLength(1);
    expect(issues[0].code).toBe("INVALID_CIN_LENGTH");
  });

  it("detects an invalid listing indicator", () => {
    const issues = validateCINFormat(createCIN("X"));

    expect(issues.map((issue) => issue.code)).toContain(
      "INVALID_LISTING_CODE"
    );
  });

  it("detects an invalid industry code", () => {
    const issues = validateCINFormat(createCIN("L", "12A45"));

    expect(issues.map((issue) => issue.code)).toContain(
      "INVALID_INDUSTRY_FORMAT"
    );
  });

  it("detects an invalid state code format", () => {
    const issues = validateCINFormat(
      createCIN("L", "12345", "M1")
    );

    expect(issues.map((issue) => issue.code)).toContain(
      "INVALID_STATE_FORMAT"
    );
  });

  it("detects an invalid incorporation year format", () => {
    const issues = validateCINFormat(
      createCIN("L", "12345", "MH", "20A0")
    );

    expect(issues.map((issue) => issue.code)).toContain(
      "INVALID_YEAR_FORMAT"
    );
  });

  it("rejects year 0000", () => {
    const issues = validateCINFormat(
      createCIN("L", "12345", "MH", "0000")
    );

    expect(issues.map((issue) => issue.code)).toContain(
      "INVALID_YEAR_VALUE"
    );
  });

  it("accepts an old non-zero year without imposing a historical minimum", () => {
    const issues = validateCINFormat(
      createCIN("L", "12345", "MH", "1800")
    );

    expect(issues).toEqual([]);
  });

  it("produces a warning for a future incorporation year", () => {
    const futureYear = String(new Date().getFullYear() + 1);

    const issues = validateCINFormat(
      createCIN("L", "12345", "MH", futureYear)
    );

    expect(issues).toHaveLength(1);
    expect(issues[0].code).toBe("FUTURE_INCORPORATION_YEAR");
    expect(issues[0].severity).toBe("WARNING");
    expect(issues[0].stage).toBe("FORMAT");
  });

  it("detects an invalid company type format", () => {
    const issues = validateCINFormat(
      createCIN("L", "12345", "MH", "2020", "P1C")
    );

    expect(issues.map((issue) => issue.code)).toContain(
      "INVALID_COMPANY_TYPE_FORMAT"
    );
  });

  it("detects an invalid registration number format", () => {
    const issues = validateCINFormat(
      createCIN("L", "12345", "MH", "2020", "PLC", "00A001")
    );

    expect(issues.map((issue) => issue.code)).toContain(
      "INVALID_REGISTRATION_FORMAT"
    );
  });

  it("collects multiple format errors instead of stopping at the first", () => {
    const issues = validateCINFormat(
      createCIN("X", "12A45", "M1", "20A0", "P1C", "00A001")
    );

    const issueCodes = issues.map((issue) => issue.code);

    expect(issueCodes).toContain("INVALID_LISTING_CODE");
    expect(issueCodes).toContain("INVALID_INDUSTRY_FORMAT");
    expect(issueCodes).toContain("INVALID_STATE_FORMAT");
    expect(issueCodes).toContain("INVALID_YEAR_FORMAT");
    expect(issueCodes).toContain("INVALID_COMPANY_TYPE_FORMAT");
    expect(issueCodes).toContain("INVALID_REGISTRATION_FORMAT");

    expect(issues).toHaveLength(6);
    expect(issues.every((issue) => issue.severity === "ERROR")).toBe(true);
    expect(issues.every((issue) => issue.stage === "FORMAT")).toBe(true);
  });

  it("accepts the current calendar year without a future-year warning", () => {
    const currentYear = String(new Date().getFullYear());

    const issues = validateCINFormat(
      createCIN("L", "12345", "MH", currentYear)
    );

    expect(issues).toEqual([]);
  });
});
