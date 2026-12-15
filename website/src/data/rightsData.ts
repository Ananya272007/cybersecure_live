export interface CitizenRight {
  id: string;
  code: string;
  title: string;
  sectionRef: string;
  simpleExplanation: string;
  indianExample: string;
  whyItMatters: string;
  howToExercise: string;
  diagramLabel: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const citizenRights: CitizenRight[] = [
  {
    id: "access",
    code: "A",
    title: "Right to Information and Access",
    sectionRef: "Section 11",
    simpleExplanation:
      "You have the right to ask any company what personal data of yours they hold, what they are doing with it, and which third parties they have shared it with.",
    indianExample:
      "You notice spam calls right after signing up on a loan comparison app. You can ask the app for a summary of your data and a list of partners they shared your phone number with.",
    whyItMatters:
      "Transparency stops hidden data sharing. When companies know you can inspect who has your data, they are far more careful about selling or passing it along.",
    howToExercise:
      "Write to the company's Data Protection Officer or grievance email listed in their privacy notice requesting a summary of your personal data and sharing details.",
    diagramLabel: "You → Request Summary → Company Shares Data & Partner List",
  },
  {
    id: "correction-erasure",
    code: "B",
    title: "Right to Correction and Erasure",
    sectionRef: "Section 12",
    simpleExplanation:
      "You can ask a company to fix wrong or outdated details about you—and to delete your personal data once you no longer use their service or withdraw consent.",
    indianExample:
      "You stopped using an old food-delivery app two years ago. You can request that they erase your saved home addresses, phone number, and order profile unless required by tax or other laws.",
    whyItMatters:
      "Old, forgotten accounts are prime targets for data leaks. Deleting unused profiles shrinks your digital footprint and reduces scam exposure.",
    howToExercise:
      "Use the app's 'Delete Account / Erase Data' option or email their grievance contact. Keep a screenshot or reference number of your request.",
    diagramLabel: "Outdated / Unused Data → Request Erasure → Permanent Deletion",
  },
  {
    id: "withdraw-consent",
    code: "C",
    title: "Right to Withdraw Consent",
    sectionRef: "Section 6(4)",
    simpleExplanation:
      "Saying 'yes' once does not mean 'yes' forever. You can withdraw your permission at any time, and withdrawing consent must be just as easy as giving it.",
    indianExample:
      "You agreed to receive promotional WhatsApp messages from a retail store during checkout. You can revoke that consent with a single click or reply, and they must stop.",
    whyItMatters:
      "Prevents companies from trapping users in endless dark-pattern menus just to opt out of tracking or marketing.",
    howToExercise:
      "Use the platform's Consent Manager, unsubscribe link, or privacy settings—if it took one tap to agree, it should not require a phone call to opt out.",
    diagramLabel: "Consent Given → One-Click Withdrawal → Processing Stops",
  },
  {
    id: "grievance-redressal",
    code: "D",
    title: "Right to Grievance Redressal",
    sectionRef: "Section 13",
    simpleExplanation:
      "Every company handling your data must offer an accessible, responsive system to hear and resolve your privacy complaints—and if they fail, you can escalate to the Data Protection Board of India.",
    indianExample:
      "An app refuses to correct your wrongly linked phone number or ignores your deletion request. You file a formal grievance with their officer first, then escalate to the Board if unresolved.",
    whyItMatters:
      "A right without enforcement is just a suggestion. Grievance redressal gives citizens a clear legal escalation path.",
    howToExercise:
      "Always submit your complaint to the company's Grievance Officer first (required before approaching the Data Protection Board) and save the ticket ID.",
    diagramLabel: "Issue → Company Grievance Officer → Data Protection Board",
  },
  {
    id: "nominate",
    code: "E",
    title: "Right to Nominate",
    sectionRef: "Section 14",
    simpleExplanation:
      "You can nominate another trusted person to exercise your data rights (like accessing or deleting your accounts) in the event of your death or incapacity.",
    indianExample:
      "Just like naming a nominee on a bank account, you can designate a family member to manage or close your digital accounts and personal records if something happens to you.",
    whyItMatters:
      "Protects families from being locked out of essential digital records or leaving sensitive accounts exposed indefinitely.",
    howToExercise:
      "Add a nominee through the service's account/privacy settings where supported under DPDP rules.",
    diagramLabel: "You → Designate Trusted Nominee → Rights Protected",
  },
];

export const rightsQuizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question:
      "A shopping app you haven't used in 3 years still holds your phone number and home address. Can you ask them to delete it?",
    options: [
      "No, once you sign up, companies own the data forever.",
      "Yes, under Section 12 of the DPDP Act, you can request erasure unless another law requires keeping it.",
      "Only if you pay an account closure fee.",
    ],
    correctIndex: 1,
    explanation:
      "Under Section 12 (Right to Correction and Erasure), you can ask a Data Fiduciary to erase your personal data once consent is withdrawn or the purpose is no longer served, unless retention is required by law.",
  },
  {
    id: 2,
    question:
      "You gave consent to an app with one tap, but to withdraw consent they force you to send a physical letter by post. Is this allowed?",
    options: [
      "Yes, companies can choose any withdrawal process.",
      "No—the DPDP Act requires that withdrawing consent must be as easy as giving it.",
      "Only for financial apps.",
    ],
    correctIndex: 1,
    explanation:
      "Section 6(4) of the DPDP Act, 2023 explicitly states that the ease of withdrawing consent must be comparable to the ease with which consent was given.",
  },
  {
    id: 3,
    question:
      "If a company ignores your privacy complaint, what is the proper order of steps under the DPDP Act?",
    options: [
      "Approach the company's Grievance Redressal mechanism first, then escalate to the Data Protection Board of India.",
      "Skip the company and go straight to a criminal court.",
      "There is no escalation body for digital privacy in India.",
    ],
    correctIndex: 0,
    explanation:
      "Section 13 requires citizens to exhaust the Data Fiduciary's grievance redressal system first before escalating unresolved complaints to the Data Protection Board of India.",
  },
  {
    id: 4,
    question:
      "What does the 'Right to Nominate' allow you to do?",
    options: [
      "Nominate a company to sell your data for rewards.",
      "Appoint a trusted person to exercise your data rights in case of your death or incapacity.",
      "Nominate a friend to use your paid streaming password.",
    ],
    correctIndex: 1,
    explanation:
      "Section 14 gives every Data Principal the right to nominate another individual to exercise their DPDP rights in the event of death or incapacity.",
  },
  {
    id: 5,
    question:
      "Which body can impose penalties of up to ₹250 crore on companies for failing to prevent a data breach?",
    options: [
      "The Data Protection Board of India",
      "Your local municipal corporation",
      "The Telecom Regulatory Authority only",
    ],
    correctIndex: 0,
    explanation:
      "The Data Protection Board of India is empowered under the DPDP Act, 2023 to inquire into data breaches and impose penalties listed in the Schedule (up to ₹250 crore).",
  },
];
