import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldAlert, CheckCircle2 } from "lucide-react";
import { breachOverview, breachStages } from "../data/breachesData";

export default function DataBreachesPage() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const currentStage = breachStages[activeStageIdx];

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
            Section 2(u) &amp; Section 8(6) • Breach Awareness
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#0F2537] sm:text-4xl">
            Understanding Data Breaches
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#0F2537]/80">
            {breachOverview.definition}
          </p>
        </div>
      </section>

      {/* Interactive 5-Stage Visual Diagram */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="rounded-2xl border border-[#0F2537]/12 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1D6F63]">
                Interactive Anatomy of a Breach
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#0F2537]">
                How a Data Breach Happens (Click Each Stage)
              </h2>
            </div>
            <span className="text-xs font-medium text-[#0F2537]/60">
              Stage {activeStageIdx + 1} of {breachStages.length}
            </span>
          </div>

          {/* Step-by-Step Horizontal Diagram */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5" role="tablist" aria-label="Data breach stages">
            {breachStages.map((stage, idx) => {
              const isActive = idx === activeStageIdx;
              const isWarning = idx === 1 || idx === 2 || idx === 3;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStageIdx(idx)}
                  className={`relative flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                    isActive
                      ? isWarning
                        ? "border-[#C84B31] bg-[#C84B31] text-white shadow-sm"
                        : "border-[#0F2537] bg-[#0F2537] text-[#FAF8F5] shadow-sm"
                      : "border-[#0F2537]/12 bg-[#FAF8F5] text-[#0F2537] hover:bg-[#EFECE6]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-lg font-bold opacity-80">
                      {stage.stepNumber}
                    </span>
                    {idx < breachStages.length - 1 && (
                      <ArrowRight className="hidden h-4 w-4 opacity-50 lg:block" aria-hidden="true" />
                    )}
                  </div>
                  <div className="mt-3">
                    <span className="block text-sm font-bold">{stage.title}</span>
                    <span className="mt-0.5 block text-xs opacity-80">{stage.shortLabel}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Details */}
          <div className="mt-6 rounded-xl border border-[#0F2537]/10 bg-[#FAF8F5] p-6">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#1D6F63]">
                  Stage {currentStage.stepNumber} • {currentStage.shortLabel}
                </span>
                <h3 className="mt-1 font-serif text-2xl font-bold text-[#0F2537]">
                  {currentStage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#0F2537]/85">
                  {currentStage.description}
                </p>
              </div>
              <div className="space-y-3 lg:col-span-5">
                <div className="rounded-lg border border-[#0F2537]/10 bg-white p-3.5">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#0F2537]/60">
                    Real-World Example
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[#0F2537]/85">
                    {currentStage.example}
                  </p>
                </div>
                <div className="rounded-lg border border-[#1D6F63]/20 bg-[#1D6F63]/5 p-3.5">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#1D6F63]">
                    Protection &amp; Legal Note
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[#0F2537]/85">
                    {currentStage.citizenAction}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Causes & Misuse */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-[#0F2537]/10 bg-white p-6">
            <h2 className="font-serif text-xl font-bold text-[#0F2537]">Common Causes</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#0F2537]/80">
              {breachOverview.commonCauses.map((cause) => (
                <li key={cause} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C84B31]" />
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#0F2537]/10 bg-white p-6">
            <h2 className="font-serif text-xl font-bold text-[#0F2537]">
              How Leaked Data Is Misused
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#0F2537]/80">
              {breachOverview.howDataIsMisused.map((misuse) => (
                <li key={misuse} className="flex items-start gap-2.5">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#C84B31]" />
                  <span>{misuse}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Company Duties vs Citizen Safety Steps */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-[#0F2537]/12 bg-[#EFECE6] p-6">
            <h2 className="font-serif text-xl font-bold text-[#0F2537]">
              What Companies Must Do
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#0F2537]/85">
              {breachOverview.companyDuties.map((duty) => (
                <li key={duty} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2537]" />
                  <span>{duty}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#1D6F63]/25 bg-[#1D6F63]/5 p-6">
            <h2 className="font-serif text-xl font-bold text-[#0F2537]">
              Step-by-Step Citizen Safety Actions
            </h2>
            <ol className="mt-4 space-y-3 text-sm text-[#0F2537]/85">
              {breachOverview.citizenSafetySteps.map((step, i) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1D6F63] text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
