import { useState } from "react";
import { motion } from "framer-motion";
import { CheckSquare, Square, ExternalLink, ShieldAlert, Info } from "lucide-react";
import {
  actionGuides,
  privacyChecklist,
  officialPortals,
} from "../data/takeActionData";

export default function TakeActionPage() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const completedCount = privacyChecklist.filter((item) => checked[item.id]).length;

  function toggleItem(id: string) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="pb-16"
    >
      {/* Header */}
      <section className="border-b border-[#0F2537]/10 bg-[#EFECE6] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#1D6F63]">
            Practical Citizen Toolkit
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#0F2537] sm:text-4xl">
            Take Action to Protect Your Digital Privacy
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#0F2537]/80">
            Step-by-step habits, an interactive readiness checklist, and verified official
            government portals for reporting fraud or reading the law.
          </p>
        </div>
      </section>

      {/* Practical Guides */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <h2 className="font-serif text-2xl font-bold text-[#0F2537] sm:text-3xl">
          Practical Everyday Guides
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {actionGuides.map((g) => (
            <article
              key={g.title}
              className="rounded-xl border border-[#0F2537]/10 bg-white p-6"
            >
              <h3 className="font-serif text-xl font-bold text-[#0F2537]">{g.title}</h3>
              <p className="mt-1 text-xs font-medium text-[#1D6F63]">{g.summary}</p>
              <ol className="mt-4 space-y-2.5 text-sm text-[#0F2537]/85">
                {g.steps.map((st, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFECE6] text-xs font-bold text-[#0F2537]">
                      {idx + 1}
                    </span>
                    <span>{st}</span>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Privacy Awareness Checklist */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="rounded-2xl border border-[#0F2537]/12 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0F2537]/10 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1D6F63]">
                Interactive Tool
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#0F2537]">
                Privacy Awareness Checklist
              </h2>
            </div>
            <div className="rounded-lg bg-[#EFECE6] px-4 py-2 text-sm font-semibold text-[#0F2537]">
              Readiness: {completedCount} / {privacyChecklist.length}
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {privacyChecklist.map((item) => {
              const isDone = !!checked[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-colors ${
                    isDone
                      ? "border-[#1D6F63] bg-[#1D6F63]/5"
                      : "border-[#0F2537]/10 bg-[#FAF8F5] hover:bg-[#EFECE6]/70"
                  }`}
                >
                  {isDone ? (
                    <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-[#1D6F63]" />
                  ) : (
                    <Square className="mt-0.5 h-5 w-5 shrink-0 text-[#0F2537]/45" />
                  )}
                  <div>
                    <span
                      className={`block text-sm font-medium ${
                        isDone ? "text-[#0F2537] line-through opacity-75" : "text-[#0F2537]"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="mt-1 block text-xs text-[#0F2537]/65">{item.tip}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grievance Escalation & Verified Official Portals */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="rounded-2xl border border-[#C84B31]/25 bg-[#FAF8F5] p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#C84B31]" />
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#0F2537]">
                Verified Official Government Portals
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#0F2537]/80">
                Always escalate privacy complaints to the company's Grievance Officer first. For
                active financial cyber fraud, call <strong>1930</strong> or report immediately on
                the official National Cyber Crime Reporting Portal.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {officialPortals.map((portal) => (
              <a
                key={portal.url}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start justify-between gap-3 rounded-xl border border-[#0F2537]/12 bg-white p-5 transition-colors hover:border-[#1D6F63]"
              >
                <div>
                  <h3 className="font-serif text-base font-bold text-[#0F2537]">
                    {portal.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#0F2537]/75">
                    {portal.purpose}
                  </p>
                  <span className="mt-2 inline-block text-xs font-semibold text-[#1D6F63]">
                    {portal.displayUrl}
                  </span>
                </div>
                <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-[#0F2537]/50" />
              </a>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-[#0F2537]/10 bg-white p-4 text-xs text-[#0F2537]/80">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C84B31]" />
            <p>
              <strong>Important Notice:</strong> CyberSecure is an independent educational
              website. It is <strong>not</strong> an official government complaint portal and cannot
              receive or adjudicate legal complaints.
            </p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
