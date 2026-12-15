export interface BreachStage {
  id: string;
  stepNumber: string;
  title: string;
  shortLabel: string;
  description: string;
  example: string;
  citizenAction: string;
}

export const breachOverview = {
  definition:
    "Under Section 2(u) of the DPDP Act, 2023, a 'personal data breach' means any unauthorised processing of personal data or accidental disclosure, acquisition, sharing, use, alteration, destruction, or loss of access to personal data that compromises its confidentiality, integrity, or availability.",
  commonCauses: [
    "Unsecured or misconfigured cloud storage buckets and APIs",
    "Weak employee passwords or lack of multi-factor authentication (MFA)",
    "Phishing attacks targeting company staff or customer support teams",
    "Outdated software with unpatched security vulnerabilities",
    "Insider misuse or sharing customer spreadsheets over unencrypted channels",
  ],
  howDataIsMisused: [
    "Targeted UPI, banking, and fake-KYC scams using your real name and phone number",
    "SIM-swap fraud and unauthorised OTP interception",
    "Credential stuffing (reusing leaked email/password pairs on other apps)",
    "Impersonation and harassment on social media or messaging apps",
  ],
  companyDuties: [
    "Maintain reasonable security safeguards (encryption, access controls, audits) under Section 8(5).",
    "Notify the Data Protection Board of India AND every affected citizen without delay under Section 8(6).",
    "Take immediate steps to contain the breach and mitigate harm to users.",
  ],
  citizenSafetySteps: [
    "Change passwords immediately on the affected service and any other account sharing that password.",
    "Enable two-factor authentication (2FA) on email, banking, and social media accounts.",
    "Watch out for 'too specific' scam calls or SMS messages referencing your real order or KYC details.",
    "If money is lost or an account is hijacked, call 1930 or report at cybercrime.gov.in immediately.",
  ],
};

export const breachStages: BreachStage[] = [
  {
    id: "user-data",
    stepNumber: "01",
    title: "User Data",
    shortLabel: "Collection & Storage",
    description:
      "You share personal details—name, phone number, email, address, or KYC documents—with an app, hospital, or online store for a legitimate service.",
    example: "Uploading your PAN and phone number to verify an account on a shopping or fintech app.",
    citizenAction: "Share only what is necessary and check app permissions before granting access.",
  },
  {
    id: "security-failure",
    stepNumber: "02",
    title: "Security Failure",
    shortLabel: "Safeguard Breakdown",
    description:
      "The company fails to maintain reasonable security safeguards—for example, leaving a database unencrypted, misconfiguring a cloud server, or falling for staff phishing.",
    example: "An internal database backup is left on an unprotected cloud server without authentication.",
    citizenAction: "Companies are legally bound under Section 8(5) to prevent this; failure carries up to ₹250 crore penalty.",
  },
  {
    id: "unauthorised-access",
    stepNumber: "03",
    title: "Unauthorised Access",
    shortLabel: "Data Exposure",
    description:
      "Attackers, scrapers, or unauthorised parties copy, download, alter, or leak the exposed personal data.",
    example: "Millions of customer phone numbers and order histories are scraped or listed on a dark web forum.",
    citizenAction: "Under Section 8(6), the company must notify both the Data Protection Board and you.",
  },
  {
    id: "potential-harm",
    stepNumber: "04",
    title: "Potential Harm",
    shortLabel: "Real-World Impact",
    description:
      "Leaked records are used for targeted phishing, fake KYC/courier scams, identity theft, financial fraud, or harassment.",
    example: "A scammer calls pretending to be your bank, quoting your real address and last order to trick you into sharing an OTP.",
    citizenAction: "Never share OTPs or click unknown links—even if the caller knows your personal details.",
  },
  {
    id: "response-reporting",
    stepNumber: "05",
    title: "Response and Reporting",
    shortLabel: "Containment & Redressal",
    description:
      "The company must contain the leak and inform users; affected citizens secure their accounts and report fraud or unresolved grievances.",
    example: "You reset passwords, enable 2FA, report financial fraud on 1930 / cybercrime.gov.in, or escalate data-breach complaints to the Board.",
    citizenAction: "Keep screenshots of breach notices, scam messages, and grievance ticket IDs.",
  },
];
