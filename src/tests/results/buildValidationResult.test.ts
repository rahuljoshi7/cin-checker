
import { describe, it, expect } from "vitest";

import { buildValidationResult } from "../../core/results/buildValidationResult";

import type { ParsedIdentifier } from "../../types/identifier.types";
import type { ValidationIssue } from "../../types/validation.types";
import type { CINDecodedData } from "../../types/decoding.types";

describe("buildValidationResult", () => {
  const cinIdentifier: ParsedIdentifier = {
    originalInput: "L12345MH2020PLC123456",
    normalizedInput: "L12345MH2020PLC123456",
    lineNumber: 1,
    identifierType: "CIN",
  };

  const validPipeline = {
    format: "PASS",
    structural: "PASS",
  } as const;

  const decodedData: CINDecodedData = {
    listingIndicator: "L",
    listingStatus: "LISTED",
    industryCode: "12345",
    stateCode: "MH",
    incorporationYear: 2020,
    companyTypeCode: "PLC",
    registrationNumber: "123456",
  };


it("builds a valid CIN result", () => {
  const result = buildValidationResult({
    identifier: cinIdentifier,
    issues: [],
    pipeline: validPipeline,
    decodedData,
  });

  expect(result.status).toBe("VALID");
  expect(result.identifierType).toBe("CIN");

  if (result.identifierType === "CIN") {
    expect(result.decodedData).toEqual(decodedData);
  } else {
    throw new Error("Expected a CIN validation result.");
  }
});

  it("separates errors and warnings", () => {
    const issues: ValidationIssue[] = [
      {
        code: "INVALID_CIN_LENGTH",
        message: "Invalid CIN length.",
        stage: "FORMAT",
        severity: "ERROR",
      },
      {
        code: "NIC_REFERENCE_NOT_CONFIRMED",
        message: "NIC reference is unconfirmed.",
        stage: "STRUCTURAL",
        severity: "WARNING",
      },
    ];

    const result = buildValidationResult({
      identifier: cinIdentifier,
      issues,
      pipeline: {
        format: "FAIL",
        structural: "PASS",
      },
    });

    expect(result.errors).toHaveLength(1);
    expect(result.warnings).toHaveLength(1);
    expect(result.issues).toHaveLength(2);
    expect(result.status).toBe("INVALID");
  });

  it("returns INVALID when errors exist", () => {
    const issue: ValidationIssue = {
      code: "INVALID_LISTING_CODE",
      message: "Invalid listing indicator.",
      stage: "FORMAT",
      severity: "ERROR",
    };

    const result = buildValidationResult({
      identifier: cinIdentifier,
      issues: [issue],
      pipeline: {
        format: "FAIL",
        structural: "NOT_RUN",
      },
    });

    expect(result.status).toBe("INVALID");
  });

  it("returns UNSUPPORTED when structural status is UNSUPPORTED and no errors exist", () => {
    const result = buildValidationResult({
      identifier: cinIdentifier,
      issues: [],
      pipeline: {
        format: "PASS",
        structural: "UNSUPPORTED",
      },
    });

    expect(result.status).toBe("UNSUPPORTED");
  });

  it("gives INVALID precedence over UNSUPPORTED", () => {
    const issue: ValidationIssue = {
      code: "INVALID_CIN_LENGTH",
      message: "Invalid CIN length.",
      stage: "FORMAT",
      severity: "ERROR",
    };

    const result = buildValidationResult({
      identifier: cinIdentifier,
      issues: [issue],
      pipeline: {
        format: "FAIL",
        structural: "UNSUPPORTED",
      },
    });

    expect(result.status).toBe("INVALID");
  });

  it("sets MCA verification to NOT_CHECKED", () => {
    const result = buildValidationResult({
      identifier: cinIdentifier,
      issues: [],
      pipeline: validPipeline,
    });

    expect(result.verification.status).toBe("NOT_CHECKED");
  });

  it("builds an LLPIN result without CIN decoded data", () => {
    const identifier: ParsedIdentifier = {
      originalInput: "ABC-1234",
      normalizedInput: "ABC-1234",
      lineNumber: 2,
      identifierType: "LLPIN",
    };

    const result = buildValidationResult({
      identifier,
      issues: [],
      pipeline: validPipeline,
      decodedData,
    });

    expect(result.identifierType).toBe("LLPIN");
    expect("decodedData" in result).toBe(false);
  });

  it("builds an UNKNOWN identifier result", () => {
    const identifier: ParsedIdentifier = {
      originalInput: "UNKNOWN123",
      normalizedInput: "UNKNOWN123",
      lineNumber: 3,
      identifierType: "UNKNOWN",
    };

    const result = buildValidationResult({
      identifier,
      issues: [],
      pipeline: {
        format: "NOT_RUN",
        structural: "NOT_RUN",
      },
    });

    expect(result.identifierType).toBe("UNKNOWN");
    expect(result.status).toBe("VALID");
  });
});
