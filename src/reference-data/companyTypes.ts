import type { ReferenceEntry } from "../types";

export const companyTypes: ReferenceEntry[] = [
  {
    code: "GOI",
    name: "Union Government Company",
    status: "CURRENT",
    evidence: [
      {
        evidenceStatus: "GOVERNMENT_SOURCE",
        sourceName:
          "MoSPI Annual Survey of Industries 2023-24 Instruction Manual",
        sourceUrl:
          "https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf",
        notes:
          "Explicitly listed as a CIN ownership code. Its inclusion represents documented CIN usage and does not guarantee current MCA allocation availability.",
      },
    ],
  },
  {
    code: "SGC",
    name: "State Government Company",
    status: "CURRENT",
    evidence: [
      {
        evidenceStatus: "GOVERNMENT_SOURCE",
        sourceName:
          "MoSPI Annual Survey of Industries 2023-24 Instruction Manual",
        sourceUrl:
          "https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf",
        notes:
          "Explicitly listed as a CIN ownership code. Its inclusion represents documented CIN usage and does not guarantee current MCA allocation availability.",
      },
    ],
  },
  {
    code: "PLC",
    name: "Public Limited Indian Non-government Company",
    status: "CURRENT",
    evidence: [
      {
        evidenceStatus: "GOVERNMENT_SOURCE",
        sourceName:
          "MoSPI Annual Survey of Industries 2023-24 Instruction Manual",
        sourceUrl:
          "https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf",
        notes:
          "Explicitly listed as a CIN ownership code. Its inclusion represents documented CIN usage and does not guarantee current MCA allocation availability.",
      },
    ],
  },
  {
    code: "PTC",
    name: "Private Limited Indian Non-government Company",
    status: "CURRENT",
    evidence: [
      {
        evidenceStatus: "GOVERNMENT_SOURCE",
        sourceName:
          "MoSPI Annual Survey of Industries 2023-24 Instruction Manual",
        sourceUrl:
          "https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf",
        notes:
          "Explicitly listed as a CIN ownership code. Its inclusion represents documented CIN usage and does not guarantee current MCA allocation availability.",
      },
    ],
  },
  {
    code: "FLC",
    name: "Public Limited Foreign Company Incorporated in India",
    status: "CURRENT",
    evidence: [
      {
        evidenceStatus: "GOVERNMENT_SOURCE",
        sourceName:
          "MoSPI Annual Survey of Industries 2023-24 Instruction Manual",
        sourceUrl:
          "https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf",
        notes:
          "Explicitly listed as a CIN ownership code. Its inclusion represents documented CIN usage and does not guarantee current MCA allocation availability.",
      },
    ],
  },
  {
    code: "FTC",
    name: "Private Limited Foreign Company Incorporated in India",
    status: "CURRENT",
    evidence: [
      {
        evidenceStatus: "GOVERNMENT_SOURCE",
        sourceName:
          "MoSPI Annual Survey of Industries 2023-24 Instruction Manual",
        sourceUrl:
          "https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf",
        notes:
          "Explicitly listed as a CIN ownership code. Its inclusion represents documented CIN usage and does not guarantee current MCA allocation availability.",
      },
      {
        evidenceStatus: "MCA_EXAMPLE",
        sourceName: "MCA STK-6 Company List",
        sourceUrl:
          "https://www.mca.gov.in/Ministry/pdf/STK6RocBanglore_11032019.pdf",
        publicationDate: "2019-03-11",
        notes:
          "Contains actual CIN examples using FTC. This demonstrates documented usage, not guaranteed current MCA allocation availability.",
      },
    ],
  },
  {
    code: "OPC",
    name: "One Person Company",
    status: "CURRENT",
    evidence: [
      {
        evidenceStatus: "MCA_EXAMPLE",
        sourceName: "MCA STK-6 Company List",
        sourceUrl:
          "https://www.mca.gov.in/Ministry/pdf/STK6RocBanglore_11032019.pdf",
        publicationDate: "2019-03-11",
        notes:
          "Contains actual CIN examples using OPC. This demonstrates documented usage, not guaranteed current MCA allocation availability.",
      },
      {
        evidenceStatus: "OFFICIAL_MCA",
        sourceName: "MCA One Person Company Guidance",
        sourceUrl:
          "https://www.mca.gov.in/content/mca/global/hi/help-faq/faqs/company-services/incorporation/one-person-company.html",
        notes:
          "Official MCA guidance identifies the One Person Company category. This does not independently establish current CIN code allocation availability.",
      },
    ],
  },
];
