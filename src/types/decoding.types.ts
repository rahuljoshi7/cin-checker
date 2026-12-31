export type ListingIndicator = "L" | "U";

export type ListingStatus =
  | "LISTED"
  | "UNLISTED";

export interface CINDecodedData {
  listingIndicator: ListingIndicator;
  listingStatus: ListingStatus;
  industryCode: string;
  stateCode: string;
  incorporationYear: number;
  companyTypeCode: string;
  registrationNumber: string;
}