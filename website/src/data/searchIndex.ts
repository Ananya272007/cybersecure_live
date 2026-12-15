import { keyTerms, actChapters } from "./actData";
import { citizenRights } from "./rightsData";
import { companyObligations, childrenScenarios } from "./companyData";
import { realWorldCases } from "./casesData";
import { breachStages } from "./breachesData";
import { penaltySchedule } from "./penaltiesData";
import { actionGuides } from "./takeActionData";

export interface SearchItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  route: string;
  keywords: string;
}

export const searchIndex: SearchItem[] = [
  {
    id: "home-breach",
    title: "Data Breach Penalties (Up to ₹250 Crore)",
    category: "Home • Legal Alert",
    summary:
      "Companies face penalties up to ₹250 crore for failing to maintain security safeguards and up to ₹200 crore for failing to report breaches.",
    route: "/",
    keywords: "penalty fine 250 crore 200 crore breach leak security safeguards",
  },
  ...keyTerms.map((t, i) => ({
    id: `term-${i}`,
    title: t.term,
    category: `Understanding the Act • ${t.legalRole}`,
    summary: t.plainExplanation,
    route: "/understanding-the-act",
    keywords: `${t.term} ${t.legalRole} ${t.plainExplanation} ${t.indianExample}`,
  })),
  ...actChapters.map((c, i) => ({
    id: `chapter-${i}`,
    title: `${c.chapter}: ${c.title} (${c.sections})`,
    category: "Understanding the Act • 8 Chapters",
    summary: c.summary,
    route: "/understanding-the-act",
    keywords: `${c.chapter} ${c.sections} ${c.title} ${c.summary}`,
  })),
  ...citizenRights.map((r) => ({
    id: `right-${r.id}`,
    title: `Right ${r.code}: ${r.title}`,
    category: `Your Rights • ${r.sectionRef}`,
    summary: r.simpleExplanation,
    route: "/your-rights",
    keywords: `${r.title} ${r.sectionRef} ${r.simpleExplanation} ${r.indianExample}`,
  })),
  {
    id: "rights-quiz",
    title: "Do You Know Your Digital Rights? (Interactive Quiz)",
    category: "Your Rights • Quiz",
    summary:
      "Test your knowledge of consent withdrawal, erasure, grievance redressal, and nomination under the DPDP Act 2023.",
    route: "/your-rights",
    keywords: "quiz test questions score digital rights",
  },
  ...companyObligations.map((o, i) => ({
    id: `obligation-${i}`,
    title: o.title,
    category: `Company Responsibilities • ${o.sectionRef}`,
    summary: o.summary,
    route: "/company-responsibilities",
    keywords: `${o.title} ${o.sectionRef} ${o.summary} ${o.practicalDetail}`,
  })),
  ...childrenScenarios.map((s, i) => ({
    id: `child-scenario-${i}`,
    title: `Children's Privacy: ${s.sector}`,
    category: "Company Responsibilities • Section 9",
    summary: s.whatLawRequires,
    route: "/company-responsibilities",
    keywords: `children under 18 parental consent targeted ads ${s.sector} ${s.scenario}`,
  })),
  ...realWorldCases.map((c) => ({
    id: `case-${c.id}`,
    title: c.title,
    category: `Real-World Cases • ${c.timeframe}`,
    summary: c.whatHappened,
    route: "/real-world-cases",
    keywords: `${c.title} ${c.organisation} ${c.dataExposed.join(" ")} ${c.lessons}`,
  })),
  ...breachStages.map((b) => ({
    id: `breach-${b.id}`,
    title: `Data Breach Stage ${b.stepNumber}: ${b.title}`,
    category: "Data Breaches • Interactive Diagram",
    summary: b.description,
    route: "/data-breaches",
    keywords: `data breach leak ${b.title} ${b.shortLabel} ${b.description} 1930`,
  })),
  ...penaltySchedule.map((p) => ({
    id: `penalty-${p.slNo}`,
    title: `${p.section}: ${p.maxPenaltyLabel}`,
    category: "Penalties • DPDP Schedule",
    summary: p.contravention,
    route: "/penalties",
    keywords: `penalty fine ${p.maxPenaltyLabel} ${p.section} ${p.contravention} board`,
  })),
  ...actionGuides.map((g, i) => ({
    id: `action-${i}`,
    title: g.title,
    category: "Take Action • Practical Guide",
    summary: g.summary,
    route: "/take-action",
    keywords: `${g.title} ${g.summary} ${g.steps.join(" ")} checklist portal 1930`,
  })),
  {
    id: "about-project",
    title: "About CyberSecure & Roadmap",
    category: "About • Sources & Roadmap",
    summary:
      "Initiative purpose, verified statutory sources, legal disclaimer, AI assistant integration, and regional language roadmap.",
    route: "/about",
    keywords: "about project sources meity india code roadmap regional languages ai",
  },
];
