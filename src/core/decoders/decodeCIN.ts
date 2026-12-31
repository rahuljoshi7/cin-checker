
import type { CINDecodedData } from "../../types/decoding.types";
import type { ParsedCINSegments } from "../parsing/parseCIN";

/**
 * Converts parsed CIN segments into structured decoded data.
 *
 * Returns null if the listing indicator or incorporation year
 * cannot be safely decoded.
 *
 * This function does not verify a CIN against MCA records.
 */
export function decodeCIN(
  parsedCIN: ParsedCINSegments
): CINDecodedData | null {
  const listingIndicator = parsedCIN.listingIndicator;

  if (listingIndicator !== "L" && listingIndicator !== "U") {
    return null;
  }

  if (!/^\d{4}$/.test(parsedCIN.incorporationYear)) {
    return null;
  }

  const incorporationYear = Number(parsedCIN.incorporationYear);

  if (incorporationYear === 0) {
    return null;
  }

  return {
    listingIndicator,
    listingStatus:
      listingIndicator === "L" ? "LISTED" : "UNLISTED",
    industryCode: parsedCIN.industryCode,
    stateCode: parsedCIN.stateCode,
    incorporationYear,
    companyTypeCode: parsedCIN.companyTypeCode,
    registrationNumber: parsedCIN.registrationNumber,
  };
}
