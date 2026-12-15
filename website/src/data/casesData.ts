export interface RealWorldCase {
  id: string;
  title: string;
  organisation: string;
  timeframe: string;
  eraBadge: "Pre-DPDP Act (2023)" | "DPDP Act Framework";
  whatHappened: string;
  dataExposed: string[];
  impactOnIndividuals: string;
  lessons: string;
}

export const casesIntro = {
  heading: "Real-World Indian Data Privacy Incidents",
  subtitle:
    "Four documented Indian data exposure incidents—presented factually without sensationalism or victim details—to show why legal safeguards matter.",
  eraDistinctionTitle: "Pre-DPDP Act Incidents vs. DPDP Act 2023 Enforcement",
  eraDistinctionBody:
    "The Digital Personal Data Protection Act was enacted in August 2023, with operational Rules and Data Protection Board enforcement following afterwards. The major Indian incidents below occurred prior to active DPDP Board enforcement—meaning they were previously handled under older IT Act rules or CERT-In advisories, and illustrate the exact gaps the DPDP Act 2023 now addresses.",
};

export const realWorldCases: RealWorldCase[] = [
  {
    id: "cowin-2023",
    title: "CoWIN Portal Data Exposure Allegations",
    organisation: "Public Vaccination Portal Ecosystem (Reviewed by CERT-In)",
    timeframe: "June 2023",
    eraBadge: "Pre-DPDP Act (2023)",
    whatHappened:
      "Reports surfaced of a Telegram bot returning citizen vaccination details when queried with mobile numbers or Aadhaar identifiers. The government stated the portal itself was not directly breached and that previously leaked datasets from other sources were being queried, while CERT-In investigated.",
    dataExposed: ["Names", "Mobile numbers", "Aadhaar / ID references", "Vaccination centre details"],
    impactOnIndividuals:
      "Raised widespread concern among citizens about how easily personal health and identity records could be linked or queried across third-party systems.",
    lessons:
      "Even when data originates from older leaks or third-party integrations, institutions must enforce strict API access controls, rate limiting, and transparent public communication.",
  },
  {
    id: "icmr-2023",
    title: "COVID-19 Testing Records Listing Report",
    organisation: "Public Health Testing Database (Reported by Resecurity)",
    timeframe: "October 2023 (Data from 2021–2022)",
    eraBadge: "Pre-DPDP Act (2023)",
    whatHappened:
      "Cybersecurity researchers reported that a massive dataset containing Indian citizens' COVID-19 testing records was advertised on a dark web forum. Authorities and CERT-In initiated an investigation into the source of the exposure.",
    dataExposed: ["Full names", "Age & gender", "Mobile numbers", "Home addresses", "Passport / Aadhaar numbers"],
    impactOnIndividuals:
      "Exposed millions of citizens to targeted phishing, impersonation scams, and unsolicited calls using accurate personal details.",
    lessons:
      "Sensitive health and identity databases require encryption at rest, strict role-based access, and automatic deletion once public-health retention periods end.",
  },
  {
    id: "fintech-2021",
    title: "Payment & Fintech Gateway Data Leaks",
    organisation: "Indian Payment Processors & Digital Wallets (e.g., Juspay / MobiKwik incidents)",
    timeframe: "2020–2021",
    eraBadge: "Pre-DPDP Act (2023)",
    whatHappened:
      "Independent security researchers and dark web monitors flagged exposed servers and leaked databases containing customer metadata, hashed card fingerprints, and KYC documents from major Indian fintech ecosystems.",
    dataExposed: ["Email addresses", "Phone numbers", "Masked/hashed card metadata", "KYC document records"],
    impactOnIndividuals:
      "Increased risk of credential stuffing, fraudulent loan/KYC calls, and financial social-engineering attacks against everyday UPI and card users.",
    lessons:
      "Under Section 8(5) and 8(6) of the DPDP Act 2023, financial Data Fiduciaries must maintain reasonable security safeguards (up to ₹250 crore penalty) and notify both the Board and affected users.",
  },
  {
    id: "travel-2022",
    title: "Misconfigured Travel & Booking Server Exposure",
    organisation: "Indian Rail & Travel Aggregators (e.g., RailYatri incident)",
    timeframe: "December 2022",
    eraBadge: "Pre-DPDP Act (2023)",
    whatHappened:
      "A misconfigured cloud server left passenger booking records accessible online, resulting in a dataset of travel logs and contact details circulating on cybercrime forums.",
    dataExposed: ["Passenger names", "Phone numbers", "Email addresses", "Travel & booking logs"],
    impactOnIndividuals:
      "Allowed scammers to craft convincing fake refund or ticket-cancellation messages using real travel dates and routes.",
    lessons:
      "Basic cloud hygiene—such as disabling public bucket access and auditing third-party Data Processors—is now a core legal duty under the DPDP Act.",
  },
];
