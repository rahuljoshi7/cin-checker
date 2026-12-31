
import { describe, expect, it } from "vitest";

import { validateCINStructure } from "../../core/validators/validateCINStructure";

import type { ParsedCINSegments } from "../../core/parsing/parseCIN";

describe("validateCINStructure", () => {
  const createParsedCIN = (
    overrides: Partial<ParsedCINSegments> = {}
  ): ParsedCINSegments => ({
    listingIndicator: "L",
    industryCode: "12345",
    stateCode: "MH",
    incorporationYear: "2020",
    companyTypeCode: "PLC",
    registrationNumber: "000001",
    ...overrides,
  });

  it("returns three structural warnings for an ordinary CIN", () => {
    const issues = validateCINStructure(createParsedCIN());

    expect(issues).toHaveLength(3);

    expect(issues.map((issue) => issue.code)).toEqual([
      "NIC_REFERENCE_NOT_CONFIRMED",
      "STATE_REFERENCE_NOT_CONFIRMED",
      "COMPANY_TYPE_REFERENCE_NOT_CONFIRMED",
    ]);
  });

  it("reports an unconfirmed NIC reference when NIC datasets are empty", () => {
    const issues = validateCINStructure(createParsedCIN());

    const nicIssue = issues.find(
      (issue) => issue.code === "NIC_REFERENCE_NOT_CONFIRMED"
    );

    expect(nicIssue).toBeDefined();
    expect(nicIssue?.severity).toBe("WARNING");
    expect(nicIssue?.stage).toBe("STRUCTURAL");
    expect(nicIssue?.message).toContain("incomplete or unavailable");
  });

  it("does not classify an unconfirmed state code as unsupported", () => {
    const issues = validateCINStructure(
      createParsedCIN({ stateCode: "ZZ" })
    );

    const stateIssue = issues.find(
      (issue) => issue.code === "STATE_REFERENCE_NOT_CONFIRMED"
    );

    expect(stateIssue).toBeDefined();
    expect(stateIssue?.severity).toBe("WARNING");
    expect(stateIssue?.message).toContain(
      "cannot currently be confirmed as unsupported"
    );
  });

  it("does not claim current MCA allocation for the documented MH code", () => {
    const issues = validateCINStructure(
      createParsedCIN({ stateCode: "MH" })
    );

    const stateIssue = issues.find(
      (issue) => issue.code === "STATE_REFERENCE_NOT_CONFIRMED"
    );

    expect(stateIssue?.severity).toBe("WARNING");
    expect(stateIssue?.message).toContain(
      "current MCA allocation has not been independently confirmed"
    );
  });

  it("treats documented company-type usage as unconfirmed current allocation", () => {
    const issues = validateCINStructure(
      createParsedCIN({ companyTypeCode: "PLC" })
    );

    const companyTypeIssue = issues.find(
      (issue) =>
        issue.code === "COMPANY_TYPE_REFERENCE_NOT_CONFIRMED"
    );

    expect(companyTypeIssue).toBeDefined();
    expect(companyTypeIssue?.severity).toBe("WARNING");
    expect(companyTypeIssue?.message).toContain(
      "documented CIN usage"
    );
    expect(companyTypeIssue?.message).toContain(
      "current MCA allocation has not been independently confirmed"
    );
  });

  it("does not classify an undocumented company type as unsupported", () => {
    const issues = validateCINStructure(
      createParsedCIN({ companyTypeCode: "XYZ" })
    );

    const companyTypeIssue = issues.find(
      (issue) =>
        issue.code === "COMPANY_TYPE_REFERENCE_NOT_CONFIRMED"
    );

    expect(companyTypeIssue).toBeDefined();
    expect(companyTypeIssue?.severity).toBe("WARNING");
  });

  it("does not select an NIC edition based on incorporation year", () => {
    const firstResult = validateCINStructure(
      createParsedCIN({ incorporationYear: "2000" })
    );

    const secondResult = validateCINStructure(
      createParsedCIN({ incorporationYear: "2020" })
    );

    const firstNICIssue = firstResult.find(
      (issue) => issue.code === "NIC_REFERENCE_NOT_CONFIRMED"
    );

    const secondNICIssue = secondResult.find(
      (issue) => issue.code === "NIC_REFERENCE_NOT_CONFIRMED"
    );

    expect(firstNICIssue).toEqual(secondNICIssue);
  });

  it("uses WARNING severity for all current reference uncertainties", () => {
    const issues = validateCINStructure(createParsedCIN());

    expect(
      issues.every((issue) => issue.severity === "WARNING")
    ).toBe(true);
  });

  it("uses STRUCTURAL stage for all reference issues", () => {
    const issues = validateCINStructure(createParsedCIN());

    expect(
      issues.every((issue) => issue.stage === "STRUCTURAL")
    ).toBe(true);
  });

  it("does not produce an unsupported or error issue with current reference data", () => {
    const issues = validateCINStructure(createParsedCIN());

    expect(
      issues.some((issue) => issue.severity === "ERROR")
    ).toBe(false);

    expect(
      issues.some((issue) => issue.code.includes("UNSUPPORTED"))
    ).toBe(false);
  });
});
