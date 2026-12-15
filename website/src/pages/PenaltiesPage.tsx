import { useState } from "react";
import { motion } from "framer-motion";
import { Scale, AlertTriangle, Info } from "lucide-react";
import { boardRole, penaltySchedule, voluntaryUndertakingNote } from "../data/penaltiesData";

export default function PenaltiesPage() {
  const [selectedSlNo, setSelectedSlNo] = useState<number>(1);
  const selectedItem =
    penaltySchedule.find((p) => p.slNo === selectedSlNo) || penaltySchedule[0];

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
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C84B31]">
            Section 33(1) &amp; The Schedule • Enforcement
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#0F2537] sm:text-4xl">
            Penalties &amp; The Data Protection Board of India
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#0F2537]/80">
            The DPDP Act, 2023 replaces weak, outdated compensation caps with substantial
            statutory penalties—up to <strong>₹250 crore</strong>—enforced by the Data Protection
            Board of India.
          </p>
        </div>
      </section>

      {/* Role of the Board & How Inquiries Work */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="rounded-2xl border border-[#0F2537]/12 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1D6F63]">
            <Scale className="h-4 w-4" aria-hidden="true" />
            <span>{boardRole.sectionsRef}</span>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[#0F2537]">{boardRole.title}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#0F2537]/80">
            {boardRole.summary}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {boardRole.inquirySteps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl border border-[#0F2537]/10 bg-[#FAF8F5] p-4"
              >
                <h3 className="font-serif text-base font-bold text-[#0F2537]">{s.step}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#0F2537]/80">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Schedule Comparison Chart & Table */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="rounded-2xl border border-[#0F2537]/12 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0F2537]/10 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C84B31]">
                Official Schedule • DPDP Act, 2023
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#0F2537]">
                Maximum Statutory Penalties Comparison
              </h2>
            </div>
            <span className="text-xs font-medium text-[#0F2537]/65">
              Click any bar or row to inspect details
            </span>
          </div>

          {/* Interactive Visual Bar Chart */}
          <div className="mt-8 space-y-4">
            {penaltySchedule.map((item) => {
              const widthPercent = Math.max((item.amountCrore / 250) * 100, 2);
              const isSelected = item.slNo === selectedSlNo;
              return (
                <button
                  key={item.slNo}
                  type="button"
                  onClick={() => setSelectedSlNo(item.slNo)}
                  className={`w-full rounded-xl border p-4 text-left transition-colors ${
                    isSelected
                      ? "border-[#0F2537] bg-[#FAF8F5]"
                      : "border-[#0F2537]/10 bg-white hover:bg-[#FAF8F5]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#0F2537]">
                      {item.section} —{" "}
                      <span className="font-normal text-[#0F2537]/80">
                        {item.contravention}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 font-serif text-base font-bold ${
                        item.highlight ? "text-[#C84B31]" : "text-[#0F2537]"
                      }`}
                    >
                      {item.maxPenaltyLabel}
                    </span>
                  </div>

                  <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[#EFECE6]">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        item.highlight ? "bg-[#C84B31]" : "bg-[#1D6F63]"
                      }`}
                      style={{ width: `${widthPercent}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Penalty Callout */}
          <div className="mt-6 rounded-xl border border-[#C84B31]/25 bg-[#C84B31]/5 p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#C84B31]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C84B31]">
                  Selected Provision • {selectedItem.section} (Schedule Sl. No. {selectedItem.slNo})
                </p>
                <p className="mt-1 font-serif text-lg font-bold text-[#0F2537]">
                  Maximum Penalty: {selectedItem.maxPenaltyLabel}
                </p>
                <p className="mt-1 text-sm text-[#0F2537]/80">{selectedItem.contravention}</p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-start gap-2.5 rounded-lg bg-[#EFECE6] p-4 text-xs leading-relaxed text-[#0F2537]/80">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1D6F63]" />
            <p>{voluntaryUndertakingNote}</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
