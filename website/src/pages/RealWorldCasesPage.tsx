import { motion } from "framer-motion";
import { FileText, Clock, ShieldAlert } from "lucide-react";
import { casesIntro, realWorldCases } from "../data/casesData";

export default function RealWorldCasesPage() {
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
            Documented Incidents • Context &amp; Lessons
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#0F2537] sm:text-4xl">
            {casesIntro.heading}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#0F2537]/80">
            {casesIntro.subtitle}
          </p>
        </div>
      </section>

      {/* Era Distinction Banner */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <div className="rounded-xl border border-[#1D6F63]/25 bg-[#1D6F63]/5 p-6">
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#1D6F63]" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-lg font-bold text-[#0F2537]">
                {casesIntro.eraDistinctionTitle}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#0F2537]/80">
                {casesIntro.eraDistinctionBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Case Studies */}
      <section className="mx-auto max-w-6xl space-y-8 px-4 pt-10 sm:px-6">
        {realWorldCases.map((c, index) => (
          <article
            key={c.id}
            className="rounded-2xl border border-[#0F2537]/12 bg-white p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0F2537]/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFECE6] font-serif text-sm font-bold text-[#0F2537]">
                  0{index + 1}
                </span>
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#0F2537] sm:text-2xl">
                    {c.title}
                  </h2>
                  <p className="text-xs font-medium text-[#0F2537]/65">
                    {c.organisation} • {c.timeframe}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[#0F2537]/15 bg-[#FAF8F5] px-3 py-1 text-xs font-semibold text-[#0F2537]">
                {c.eraBadge}
              </span>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <div>
                  <h3 className="flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#1D6F63]">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>What Happened</span>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#0F2537]/85">
                    {c.whatHappened}
                  </p>
                </div>

                <div>
                  <h3 className="flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#C84B31]">
                    <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Impact on Individuals</span>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#0F2537]/85">
                    {c.impactOnIndividuals}
                  </p>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-xl border border-[#0F2537]/10 bg-[#FAF8F5] p-4">
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
                    Categories of Data Exposed
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {c.dataExposed.map((d) => (
                      <span
                        key={d}
                        className="rounded-md border border-[#0F2537]/12 bg-white px-2.5 py-1 text-xs font-medium text-[#0F2537]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#1D6F63]/20 bg-[#1D6F63]/5 p-4">
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#1D6F63]">
                    Lessons for Citizens &amp; Companies
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#0F2537]/85">{c.lessons}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </motion.div>
  );
}
