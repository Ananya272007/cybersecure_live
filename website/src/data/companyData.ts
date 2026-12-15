export interface CompanyObligation {
  title: string;
  sectionRef: string;
  summary: string;
  practicalDetail: string;
}

export interface ChildrenScenario {
  sector: string;
  scenario: string;
  whatLawRequires: string;
}

export const companyObligations: CompanyObligation[] = [
  {
    title: "Clear, Plain-Language Notices",
    sectionRef: "Section 5",
    summary:
      "Before or when asking for consent, companies must give you a clear notice stating what data they are collecting and why.",
    practicalDetail:
      "Notices must be available in English or any of the 22 languages in the Eighth Schedule of the Indian Constitution, without burying terms in legal jargon.",
  },
  {
    title: "Valid, Specific Consent",
    sectionRef: "Section 6",
    summary:
      "Consent must be free, specific, informed, unconditional, and given through a clear affirmative action—never pre-ticked boxes.",
    practicalDetail:
      "If you only want to buy shoes on an app, they cannot force you to consent to unrelated marketing tracking just to complete the purchase.",
  },
  {
    title: "Lawful Purpose & Data Minimisation",
    sectionRef: "Section 4 & 6",
    summary:
      "Companies can only collect personal data that is strictly necessary for the stated lawful purpose.",
    practicalDetail:
      "A flashlight or calculator app has no lawful reason to demand access to your contact list or precise GPS location.",
  },
  {
    title: "Reasonable Security Safeguards",
    sectionRef: "Section 8(5)",
    summary:
      "Every Data Fiduciary must implement strong technical and organisational security measures—such as encryption and access controls—to prevent leaks.",
    practicalDetail:
      "Failing to maintain reasonable security safeguards carries the highest penalty under the Act: up to ₹250 crore.",
  },
  {
    title: "Mandatory Breach Notification",
    sectionRef: "Section 8(6)",
    summary:
      "If a personal data breach occurs, the company cannot sweep it under the rug.",
    practicalDetail:
      "They must notify both the Data Protection Board of India and every affected citizen so users can change passwords and guard against fraud.",
  },
  {
    title: "Grievance Redressal & Accountability",
    sectionRef: "Section 8(10)",
    summary:
      "Companies must publish contact details of a Grievance Officer (or Data Protection Officer for Significant Data Fiduciaries) and resolve complaints promptly.",
    practicalDetail:
      "Even if a company outsources storage to a third-party Data Processor, the main company remains legally responsible for your data's safety.",
  },
];

export const childrenProtectionRules = {
  definition:
    "Under Section 2(f) of the DPDP Act, 2023, a 'child' means any individual who has not completed 18 years of age.",
  coreRules: [
    {
      title: "Verifiable Parental Consent",
      detail:
        "Before processing any personal data of a person under 18, a company must obtain verifiable consent from their parent or lawful guardian.",
    },
    {
      title: "No Detrimental Processing",
      detail:
        "Companies are strictly prohibited from processing children's data in any way that is likely to cause a detrimental effect on the well-being of the child.",
    },
    {
      title: "Ban on Tracking, Behavioural Monitoring & Targeted Ads",
      detail:
        "Platforms cannot track children across apps, monitor their behaviour, or show targeted advertising directed at children.",
    },
  ],
};

export const childrenScenarios: ChildrenScenario[] = [
  {
    sector: "Ed-Tech Apps",
    scenario:
      "A 14-year-old student signs up for an online tuition app that asks for their phone number, school name, and tracks how long they hesitate on questions to sell 'performance' ads.",
    whatLawRequires:
      "The ed-tech platform must obtain verifiable parental consent first and cannot use behavioural monitoring or serve targeted ads to the student.",
  },
  {
    sector: "Mobile Gaming",
    scenario:
      "A free mobile game popular with school children collects device IDs and location data to push personalised in-app purchase prompts and third-party ad networks.",
    whatLawRequires:
      "Tracking and targeted advertising aimed at users under 18 are banned under Section 9(3), with penalties up to ₹200 crore for violations.",
  },
  {
    sector: "Social Media Platforms",
    scenario:
      "A 16-year-old creates a social media profile, and the platform's algorithm profiles their late-night scrolling habits to maximise engagement.",
    whatLawRequires:
      "Platforms must verify age/parental consent and avoid tracking, behavioural profiling, or processing that harms a child's well-being.",
  },
];
