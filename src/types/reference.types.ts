export type EvidenceStatus =
  | "OFFICIAL_MCA"
  | "GOVERNMENT_SOURCE"
  | "MCA_EXAMPLE"
  | "SECONDARY_SOURCE"
  | "UNVERIFIED";

export type ReferenceStatus =
  | "CURRENT"
  | "HISTORICAL";

export interface ReferenceEvidence {
  evidenceStatus: EvidenceStatus;
  sourceName: string;
  sourceUrl: string;
  publicationDate?: string;
  notes?: string;
}

export interface ReferenceEntry {
  code: string;
  name: string;
  status: ReferenceStatus;
  evidence: ReferenceEvidence[];
  notes?: string;
}

export interface ReferenceMetadata {
  datasetVersion: string;
  lastReviewed: string;
  description: string;
}