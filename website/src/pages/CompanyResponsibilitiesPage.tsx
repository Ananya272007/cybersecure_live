import { motion } from "framer-motion";
import { Shield, AlertCircle, Baby } from "lucide-react";
import {
  companyObligations,
  childrenProtectionRules,
  childrenScenarios,
} from "../data/companyData";

export default function CompanyResponsibilitiesPage() {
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
            Chapter II • Duties of Data Fiduciaries
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#0F2537] sm:text-4xl">
            Responsibilities of Companies &amp; Apps
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#0F2537]/80">
            Any business, platform, or organisation that collects your personal data is a{" "}
            <strong>Data Fiduciary</strong>. Under the DPDP Act, 2023, they carry strict legal
            duties from the moment they ask for your information.
          </p>
        </div>
      </section>

      {/* Obligations of Data Fiduciaries */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
          <Shield className="h-4 w-4 text-[#1D6F63]" aria-hidden="true" />
          <span>Core Legal Obligations</span>
        </div>
        <h2 className="mt-2 font-serif text-2xl font-bold text-[#0F2537] sm:text-3xl">
          Six Duties Every Company Must Follow
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {companyObligations.map((ob) => (
            <article
              key={ob.title}
              className="rounded-xl border border-[#0F2537]/10 bg-white p-6"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl font-bold text-[#0F2537]">{ob.title}</h3>
                <span className="rounded-full bg-[#EFECE6] px-2.5 py-0.5 text-xs font-semibold text-[#1D6F63]">
                  {ob.sectionRef}
                </span>
              </div>
              <p className="mt-3 text-sm font-medium leading-relaxed text-[#0F2537]/85">
                {ob.summary}
              </p>
              <p className="mt-3 border-t border-[#0F2537]/10 pt-3 text-xs leading-relaxed text-[#0F2537]/70">
                {ob.practicalDetail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Dedicated Section: Children's Data Protection */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="rounded-2xl border border-[#C84B31]/25 bg-white p-6 sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#C84B31]/10 px-3 py-1 text-xs font-semibold text-[#C84B31]">
            <Baby className="h-4 w-4" aria-hidden="true" />
            <span>Special Protection • Section 9</span>
          </div>

          <h2 className="mt-3 font-serif text-2xl font-bold text-[#0F2537] sm:text-3xl">
            Children's Data Protection (Under 18)
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#0F2537]/85">
            {childrenProtectionRules.definition} Because minors are especially vulnerable to
            manipulative design and profiling, the DPDP Act imposes strict rules on every app and
            website used by children.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {childrenProtectionRules.coreRules.map((rule) => (
              <div
                key={rule.title}
                className="rounded-xl border border-[#0F2537]/10 bg-[#FAF8F5] p-5"
              >
                <h3 className="font-serif text-lg font-bold text-[#0F2537]">{rule.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0F2537]/80">{rule.detail}</p>
              </div>
            ))}
          </div>

          {/* Relatable Scenarios */}
          <div className="mt-10 border-t border-[#0F2537]/10 pt-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C84B31]">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              <span>Real-World Scenarios in India</span>
            </div>
            <div className="mt-4 space-y-4">
              {childrenScenarios.map((sc) => (
                <div
                  key={sc.sector}
                  className="grid gap-4 rounded-xl border border-[#0F2537]/10 bg-[#EFECE6]/55 p-5 md:grid-cols-12"
                >
                  <div className="md:col-span-3">
                    <span className="inline-block rounded-md bg-[#0F2537] px-2.5 py-1 text-xs font-semibold text-[#FAF8F5]">
                      {sc.sector}
                    </span>
                  </div>
                  <div className="md:col-span-9 space-y-2">
                    <p className="text-sm text-[#0F2537]/90">
                      <strong>Scenario:</strong> {sc.scenario}
                    </p>
                    <p className="text-sm text-[#1D6F63]">
                      <strong>What the law requires:</strong> {sc.whatLawRequires}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
