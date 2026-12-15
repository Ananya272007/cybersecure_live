export interface PenaltyItem {
  slNo: number;
  section: string;
  contravention: string;
  maxPenaltyLabel: string;
  amountCrore: number;
  highlight?: boolean;
}

export const boardRole = {
  title: "The Data Protection Board of India",
  sectionsRef: "Chapters V & VI (Sections 18–28)",
  summary:
    "The Data Protection Board of India is an independent digital-first adjudicatory body created under the DPDP Act, 2023. Unlike traditional courts, it is designed to operate as a digital office—accepting complaints, conducting inquiries, and issuing orders online.",
  inquirySteps: [
    {
      step: "1. Trigger",
      detail:
        "An inquiry begins either when a citizen files a complaint (after exhausting the company's grievance officer), when a company reports a data breach, or on a reference from the Central Government.",
    },
    {
      step: "2. Preliminary Assessment",
      detail:
        "The Board examines whether there are sufficient grounds to proceed and may direct urgent measures to mitigate harm from a breach.",
    },
    {
      step: "3. Fair Hearing",
      detail:
        "The Board gives the Data Fiduciary a reasonable opportunity to be heard, inspects relevant records, and follows principles of natural justice.",
    },
    {
      step: "4. Penalty & Appeal",
      detail:
        "If a breach is established, the Board imposes a financial penalty up to the statutory maximum in the Schedule. Appeals go to TDSAT within 60 days.",
    },
  ],
};

export const penaltySchedule: PenaltyItem[] = [
  {
    slNo: 1,
    section: "Section 8(5)",
    contravention:
      "Failure of a Data Fiduciary to take reasonable security safeguards to prevent a personal data breach",
    maxPenaltyLabel: "Up to ₹250 Crore",
    amountCrore: 250,
    highlight: true,
  },
  {
    slNo: 2,
    section: "Section 8(6)",
    contravention:
      "Failure to notify the Data Protection Board or affected Data Principals of a personal data breach",
    maxPenaltyLabel: "Up to ₹200 Crore",
    amountCrore: 200,
  },
  {
    slNo: 3,
    section: "Section 9",
    contravention:
      "Breach of additional obligations in relation to children (verifiable parental consent, no tracking/targeted ads)",
    maxPenaltyLabel: "Up to ₹200 Crore",
    amountCrore: 200,
  },
  {
    slNo: 4,
    section: "Section 10",
    contravention:
      "Breach of additional obligations of a Significant Data Fiduciary (DPO, independent data audits, impact assessments)",
    maxPenaltyLabel: "Up to ₹150 Crore",
    amountCrore: 150,
  },
  {
    slNo: 7,
    section: "Other Provisions",
    contravention:
      "Breach of any other provision of the DPDP Act, 2023 or the rules made thereunder",
    maxPenaltyLabel: "Up to ₹50 Crore",
    amountCrore: 50,
  },
  {
    slNo: 5,
    section: "Section 15",
    contravention:
      "Breach of duties by a Data Principal (e.g., filing false/frivolous complaints or impersonating someone)",
    maxPenaltyLabel: "Up to ₹10,000",
    amountCrore: 0.001,
  },
];

export const voluntaryUndertakingNote =
  "Note (Schedule Sl. No. 6): If a Data Fiduciary breaches any term of a voluntary undertaking accepted by the Board under Section 32, the penalty can extend up to the amount applicable for the original breach under Section 28.";
