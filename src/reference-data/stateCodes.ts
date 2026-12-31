import type { ReferenceEntry } from "../types";

export const stateCodes: ReferenceEntry[] = [
  {
    code: "MH",
    name: "Maharashtra",
    status: "CURRENT",
    evidence: [
      {
        evidenceStatus: "GOVERNMENT_SOURCE",
        sourceName:
          "MoSPI Annual Survey of Industries 2023-24 Instruction Manual",
        sourceUrl:
          "https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf",
        notes:
          "The MoSPI CIN example identifies MH as Maharashtra. Current post-restructuring MCA allocation of this code has not been independently confirmed.",
      },
    ],
  },
];
