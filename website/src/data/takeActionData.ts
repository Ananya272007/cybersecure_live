export interface ActionGuide {
  title: string;
  summary: string;
  steps: string[];
}

export interface ChecklistItem {
  id: string;
  label: string;
  tip: string;
}

export interface OfficialPortal {
  name: string;
  purpose: string;
  url: string;
  displayUrl: string;
}

export const actionGuides: ActionGuide[] = [
  {
    title: "How to Read a Privacy Notice",
    summary: "Don't read all 30 pages—scan for four specific answers.",
    steps: [
      "What exact data is collected (phone, location, contacts) and why?",
      "Who else receives it (third-party advertisers, partners, data brokers)?",
      "How long is it kept after you delete your account?",
      "Who is the Grievance Officer and what is their email address?",
    ],
  },
  {
    title: "App Permissions Checklist",
    summary: "Stop apps from silently collecting data they don't need.",
    steps: [
      "Revoke 'Contacts', 'Microphone', and 'Camera' from apps that have no reason to use them.",
      "Set 'Location' to 'While Using the App' instead of 'Always'.",
      "Turn off personalised ad tracking in Android/iOS privacy settings.",
    ],
  },
  {
    title: "Withdrawing Consent & Requesting Erasure",
    summary: "Use your rights under Section 6(4) and Section 12.",
    steps: [
      "Open the app's Account / Privacy settings and opt out of promotional messages or tracking.",
      "Use the 'Delete Account' option for apps you no longer use.",
      "If unavailable, email their Grievance Officer requesting erasure and save a screenshot.",
    ],
  },
  {
    title: "Raising a Grievance",
    summary: "Follow the legal escalation path under Section 13.",
    steps: [
      "Write clearly to the company's Grievance Officer with your registered email/phone and issue.",
      "Save the complaint ticket number and date.",
      "If unresolved, escalate to the Data Protection Board of India once operational.",
    ],
  },
];

export const privacyChecklist: ChecklistItem[] = [
  {
    id: "chk-1",
    label: "Reviewed app permissions on my phone and revoked unnecessary Contacts/Location access",
    tip: "Check Settings → Privacy → Permission Manager.",
  },
  {
    id: "chk-2",
    label: "Enabled Two-Factor Authentication (2FA) on my primary email, UPI, and banking apps",
    tip: "Protects accounts even if a password is leaked elsewhere.",
  },
  {
    id: "chk-3",
    label: "Deleted or requested erasure for at least one old, unused shopping or social account",
    tip: "Fewer dormant accounts means fewer data-breach targets.",
  },
  {
    id: "chk-4",
    label: "Saved the National Cyber Helpline (1930) and cybercrime.gov.in for emergencies",
    tip: "Calling 1930 within the 'golden hour' helps freeze stolen funds.",
  },
  {
    id: "chk-5",
    label: "Turned off personalised/targeted ad tracking where possible (especially on family devices)",
    tip: "Essential for protecting children under 18 from profiling.",
  },
];

export const officialPortals: OfficialPortal[] = [
  {
    name: "National Cyber Crime Reporting Portal & Helpline 1930",
    purpose: "Report online financial fraud, hacking, impersonation, and cybercrimes.",
    url: "https://cybercrime.gov.in",
    displayUrl: "cybercrime.gov.in",
  },
  {
    name: "Ministry of Electronics and Information Technology (MeitY)",
    purpose: "Official policy updates, DPDP Rules notifications, and digital governance.",
    url: "https://www.meity.gov.in",
    displayUrl: "meity.gov.in",
  },
  {
    name: "India Code (Official Statute Repository)",
    purpose: "Read the official Gazette text of the DPDP Act, 2023 and IT Act, 2000.",
    url: "https://www.indiacode.nic.in",
    displayUrl: "indiacode.nic.in",
  },
  {
    name: "CERT-In (Indian Computer Emergency Response Team)",
    purpose: "Cybersecurity advisories, vulnerability notes, and incident reporting.",
    url: "https://www.cert-in.org.in",
    displayUrl: "cert-in.org.in",
  },
];
