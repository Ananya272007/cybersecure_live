import { motion } from "framer-motion";
import { BookOpen, Compass, ShieldCheck } from "lucide-react";
import { aboutData } from "../data/aboutData";

export default function AboutPage() {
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
            About the Initiative
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#0F2537] sm:text-4xl">
            {aboutData.purposeTitle}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#0F2537]/80">
            {aboutData.purposeBody}
          </p>
        </div>
      </section>

      {/* Legal Accuracy & Research Sources */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1D6F63]">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>Verified Research Basis</span>
        </div>
        <h2 className="mt-2 font-serif text-2xl font-bold text-[#0F2537]">
          Legal Accuracy &amp; Official Sources
        </h2>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {aboutData.sources.map((src) => (
            <div
              key={src.name}
              className="rounded-xl border border-[#0F2537]/10 bg-white p-5"
            >
              <h3 className="font-serif text-lg font-bold text-[#0F2537]">{src.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0F2537]/75">{src.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Roadmap */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="rounded-2xl border border-[#0F2537]/12 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1D6F63]">
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Future Phases</span>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[#0F2537]">Project Roadmap</h2>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {aboutData.roadmap.map((r) => (
              <div
                key={r.phase}
                className="rounded-xl border border-[#0F2537]/10 bg-[#FAF8F5] p-5"
              >
                <span className="inline-block rounded-full bg-[#EFECE6] px-2.5 py-0.5 text-xs font-semibold text-[#1D6F63]">
                  {r.phase}
                </span>
                <h3 className="mt-3 font-serif text-lg font-bold text-[#0F2537]">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0F2537]/80">{r.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <div className="flex items-start gap-3 rounded-xl border border-[#0F2537]/12 bg-[#EFECE6] p-6">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0F2537]" />
          <div>
            <h2 className="font-serif text-lg font-bold text-[#0F2537]">Educational Disclaimer</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#0F2537]/80">
              {aboutData.disclaimer}
            </p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
