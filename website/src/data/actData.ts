export interface KeyTerm {
  term: string;
  legalRole: string;
  plainExplanation: string;
  indianExample: string;
}

export interface ActChapter {
  chapter: string;
  sections: string;
  title: string;
  summary: string;
}

export const actOverview = {
  whatIsIt:
    "The Digital Personal Data Protection (DPDP) Act, 2023 is India's primary law governing how companies, apps, and institutions collect, store, use, and delete personal information in digital form.",
  whyIntroduced:
    "As India's digital economy grew—through UPI, e-commerce, Aadhaar-linked services, and smartphones—citizens needed clear legal control over their personal details and accountability for data leaks.",
  actVsRulesTitle: "Distinguishing the Act from Subsequent Rules & Notifications",
  actVsRulesBody:
    "The DPDP Act, 2023 (enacted in August 2023) sets the core legal rights, duties, and maximum penalties. Detailed operational procedures—such as exact notice formats, breach reporting timelines, and Data Protection Board procedures—are issued separately through government Rules and Gazette Notifications by the Central Government.",
};

export const keyTerms: KeyTerm[] = [
  {
    term: "Personal Data",
    legalRole: "Section 2(t)",
    plainExplanation:
      "Any data about an individual who is identifiable by or in relation to such data—your name, phone number, email, address, photo, or device identifiers.",
    indianExample: "Your mobile number linked to a food delivery or UPI app.",
  },
  {
    term: "Data Principal",
    legalRole: "Section 2(j)",
    plainExplanation:
      "You—the individual to whom the personal data relates. If the data belongs to a child (under 18) or a person with a disability, it includes their parent or lawful guardian.",
    indianExample: "A citizen booking a train ticket or opening a bank account online.",
  },
  {
    term: "Data Fiduciary",
    legalRole: "Section 2(i)",
    plainExplanation:
      "Any company, app, website, or organisation that decides why and how your personal data is collected and processed.",
    indianExample: "An e-commerce platform, fintech app, hospital portal, or ed-tech company.",
  },
  {
    term: "Consent",
    legalRole: "Section 6",
    plainExplanation:
      "Your clear, free, specific, informed, and unconditional agreement—given through a clear affirmative action—allowing a Data Fiduciary to use your data for a stated purpose.",
    indianExample: "Ticking an unchecked box after reading a plain-language notice, rather than pre-ticked boxes hidden in fine print.",
  },
  {
    term: "Data Processing",
    legalRole: "Section 2(x)",
    plainExplanation:
      "Almost any action performed on digital personal data: collecting, recording, organising, storing, sharing, altering, or erasing it.",
    indianExample: "Verifying your KYC, generating an invoice, or deleting your account upon request.",
  },
  {
    term: "Data Protection Board of India",
    legalRole: "Chapter V (Sections 18–26)",
    plainExplanation:
      "The independent adjudicatory body established to inquire into data breaches, hear citizen complaints when companies fail to resolve grievances, and impose financial penalties.",
    indianExample: "Where a citizen can escalate a complaint if an app ignores a data deletion request or leaks user records.",
  },
];

export const actChapters: ActChapter[] = [
  {
    chapter: "Chapter I",
    sections: "Sections 1–3",
    title: "Preliminary & Application",
    summary:
      "Defines key terms and explains when the Act applies: digital personal data collected in India (or digitised later), and even foreign companies offering goods or services to people in India.",
  },
  {
    chapter: "Chapter II",
    sections: "Sections 4–10",
    title: "Obligations of Data Fiduciary",
    summary:
      "Requires clear privacy notices, valid consent, lawful purpose, security safeguards, breach reporting, and strict rules for children's data and Significant Data Fiduciaries.",
  },
  {
    chapter: "Chapter III",
    sections: "Sections 11–14",
    title: "Rights and Duties of Data Principal",
    summary:
      "Grants citizens the right to access information, correct or erase data, seek grievance redressal, and nominate someone in case of death or incapacity—alongside basic citizen duties.",
  },
  {
    chapter: "Chapter IV",
    sections: "Sections 15–17",
    title: "Special Provisions & Exemptions",
    summary:
      "Covers cross-border data transfers (allowed unless restricted by government notification) and narrow exemptions such as law enforcement, legal claims, and research.",
  },
  {
    chapter: "Chapter V",
    sections: "Sections 18–26",
    title: "Data Protection Board of India",
    summary:
      "Establishes the composition, qualifications, powers, and digital-first functioning of the Data Protection Board of India.",
  },
  {
    chapter: "Chapter VI",
    sections: "Sections 27–28",
    title: "Powers, Functions & Procedure of Board",
    summary:
      "Details how the Board directs urgent breach mitigation, conducts inquiries, and handles complaints in a fair, time-bound manner.",
  },
  {
    chapter: "Chapter VII",
    sections: "Sections 29–32",
    title: "Appeal and Alternate Dispute Resolution",
    summary:
      "Provides the right to appeal Board decisions before TDSAT (Telecom Disputes Settlement and Appellate Tribunal) and allows mediation.",
  },
  {
    chapter: "Chapter VIII",
    sections: "Sections 33–44",
    title: "Penalties & Miscellaneous",
    summary:
      "Sets the framework for financial penalties (detailed in the Schedule, up to ₹250 crore), rule-making powers, and amendments to related laws.",
  },
];
