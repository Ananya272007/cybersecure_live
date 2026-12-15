import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Info } from "lucide-react";
import { actOverview, keyTerms, actChapters } from "../data/actData";

export default function UnderstandingActPage() {
  const [selectedChapter, setSelectedChapter] = useState(0);
  const current = actChapters[selectedChapter];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="pb-16"
    >
      {/* Page Header */}
      <section className="border-b border-[#0F2537]/10 bg-[#EFECE6] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#1D6F63]">
            DPDP Act, 2023 • Plain-Language Guide
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#0F2537] sm:text-4xl">
            Understanding the Digital Personal Data Protection Act
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#0F2537]/80">
            {actOverview.whatIsIt}
          </p>
        </div>
      </section>

      {/* Why Introduced + Act vs Rules */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-[#0F2537]/10 bg-white p-6 lg:col-span-6">
            <h2 className="font-serif text-xl font-bold text-[#0F2537]">
              Why Was the Act Introduced?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#0F2537]/80">
              {actOverview.whyIntroduced}
            </p>
          </div>

          <div className="rounded-xl border border-[#1D6F63]/25 bg-[#1D6F63]/5 p-6 lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1D6F63]">
              <Info className="h-4 w-4" aria-hidden="true" />
              <span>Important Distinction</span>
            </div>
            <h2 className="mt-2 font-serif text-xl font-bold text-[#0F2537]">
              {actOverview.actVsRulesTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#0F2537]/80">
              {actOverview.actVsRulesBody}
            </p>
          </div>
        </div>
      </section>

      {/* Key Terms */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <h2 className="font-serif text-2xl font-bold text-[#0F2537] sm:text-3xl">
          Key Legal Terms in Everyday English
        </h2>
        <p className="mt-2 text-sm text-[#0F2537]/75">
          Six essential concepts used throughout the DPDP Act, 2023.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {keyTerms.map((item) => (
            <article
              key={item.term}
              className="rounded-xl border border-[#0F2537]/10 bg-white p-6"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl font-bold text-[#0F2537]">{item.term}</h3>
                <span className="rounded-full bg-[#EFECE6] px-2.5 py-0.5 text-xs font-semibold text-[#1D6F63]">
                  {item.legalRole}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#0F2537]/85">
                {item.plainExplanation}
              </p>
              <p className="mt-3 border-t border-[#0F2537]/10 pt-3 text-xs text-[#0F2537]/70">
                <strong className="text-[#0F2537]">Everyday Example:</strong> {item.indianExample}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive 8 Chapters & 44 Sections Timeline */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="rounded-2xl border border-[#0F2537]/12 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0F2537]/10 pb-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1D6F63]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Structure of the Statute</span>
              </div>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#0F2537]">
                8 Chapters and 44 Sections at a Glance
              </h2>
            </div>
            <span className="rounded-lg bg-[#EFECE6] px-3 py-1.5 text-xs font-semibold text-[#0F2537]">
              Select a chapter to inspect
            </span>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Chapter Selector List */}
            <div className="flex flex-col gap-2 lg:col-span-5" role="tablist" aria-label="DPDP Act Chapters">
              {actChapters.map((ch, idx) => {
                const active = idx === selectedChapter;
                return (
                  <button
                    key={ch.chapter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedChapter(idx)}
                    className={`flex items-center justify-between rounded-lg border px-4 py-3 text-left transition-colors ${
                      active
                        ? "border-[#1D6F63] bg-[#1D6F63] text-white"
                        : "border-[#0F2537]/10 bg-[#FAF8F5] text-[#0F2537] hover:bg-[#EFECE6]"
                    }`}
                  >
                    <div>
                      <span className="block text-xs font-semibold opacity-80">{ch.chapter}</span>
                      <span className="block text-sm font-semibold">{ch.title}</span>
                    </div>
                    <span
                      className={`text-xs font-medium ${
                        active ? "text-white/90" : "text-[#0F2537]/60"
                      }`}
                    >
                      {ch.sections}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Chapter Detail */}
            <div className="lg:col-span-7">
              <div className="h-full rounded-xl border border-[#0F2537]/10 bg-[#FAF8F5] p-6 sm:p-8">
                <span className="inline-block rounded-full bg-[#EFECE6] px-3 py-1 text-xs font-semibold text-[#1D6F63]">
                  {current.chapter} • {current.sections}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-bold text-[#0F2537]">
                  {current.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#0F2537]/85">
                  {current.summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
