import type { ReferenceMetadata } from "../types";

export const stateCodesMetadata: ReferenceMetadata = {
  datasetVersion: "STATE-CODES-2026-12-31-v1",
  lastReviewed: "2026-12-31",
  description:
    "Evidence-supported CIN state and Union Territory mappings. Currently includes MH only, supported by the MoSPI ASI 2023-24 CIN example. Other candidate mappings are withheld pending official MCA ROC and State Mapping verification.",
};

export const historicalStateCodesMetadata: ReferenceMetadata = {
  datasetVersion: "HISTORICAL-STATE-CODES-2026-12-31-v1",
  lastReviewed: "2026-12-31",
  description:
    "Historical CIN state and Union Territory mappings. No entries are included because no complete historical CIN-specific mapping has been established.",
};

export const companyTypesMetadata: ReferenceMetadata = {
  datasetVersion: "COMPANY-TYPES-2026-12-31-v1",
  lastReviewed: "2026-12-31",
  description:
    "Seven documented CIN company-type codes: GOI, SGC, PLC, PTC, FLC, FTC and OPC. Six are documented in the MoSPI ASI 2023-24 manual; OPC is supported by MCA company examples and guidance. Inclusion documents historical or published CIN usage and does not establish guaranteed current MCA allocation availability. Additional codes remain excluded pending allocation-status research.",
};

export const nic2004Metadata: ReferenceMetadata = {
  datasetVersion: "NIC-2004",
  lastReviewed: "2026-12-31",
  description:
    "NIC 2004 five-digit subclass reference. MoSPI documents 1,191 subclasses. Source: https://www.mospi.gov.in/sites/default/files/main_menu/national_industrial_classification/nic_2004_struc_detail.pdf. Population is deferred pending complete extraction and verification.",
};

export const nic2008Metadata: ReferenceMetadata = {
  datasetVersion: "NIC-2008",
  lastReviewed: "2026-12-31",
  description:
    "NIC 2008 five-digit subclass reference. MoSPI documents 1,304 subclasses. Source: https://www.mospi.gov.in/new-nic-2008-codefinder. The official Excel resource and corrigendum must be reconciled before population. NIC 2025 is excluded.",
};

export const referenceMetadata: ReferenceMetadata[] = [
  stateCodesMetadata,
  historicalStateCodesMetadata,
  companyTypesMetadata,
  nic2004Metadata,
  nic2008Metadata,
];
