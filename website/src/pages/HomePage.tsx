import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, AlertTriangle, BookOpen, Building2 } from "lucide-react";
import EditorialVisual from "../components/EditorialVisual";
import {
  heroData,
  whyPrivacyMatters,
  dataLifecycleSteps,
  whyDpdpIntroduced,
  breachConsequenceHighlight,
} from "../data/homeData";
import { citizenRights } from "../data/rightsData";
import { companyObligations } from "../data/companyData";

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Hero Section */}
      <section className="border-b border-[#0F2537]/10 bg-[#FAF8F5] py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1D6F63]">
              {heroData.eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight tracking-tight text-[#0F2537] sm:text-5xl">
              {heroData.heading}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#0F2537]/80 sm:text-lg">
              {heroData.subtext}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={heroData.primaryCta.to}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F2537] px-5 py-3 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#0F2537]/90"
              >
                <span>{heroData.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={heroData.secondaryCta.to}
                className="inline-flex items-center gap-2 rounded-lg border border-[#0F2537]/20 bg-white px-5 py-3 text-sm font-semibold text-[#0F2537] transition-colors hover:bg-[#EFECE6]"
              >
                <span>{heroData.secondaryCta.label}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EditorialVisual />
          </div>
        </div>
      </section>

      {/* Why Digital Privacy Matters */}
      <section className="bg-white py-16 border-b border-[#0F2537]/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-3xl font-bold text-[#0F2537]">
                Why Digital Privacy Matters Today
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#0F2537]/75">
                Privacy is not about having something to hide—it is about having control over who
                knows your identity, finances, and daily habits.
              </p>
            </div>
            <div className="divide-y divide-[#0F2537]/10 lg:col-span-8">
              {whyPrivacyMatters.map((item) => (
                <div key={item.title} className="py-5 first:pt-0 last:pb-0">
                  <h3 className="font-serif text-xl font-semibold text-[#0F2537]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0F2537]/80">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What Happens to Personal Data Online (Lifecycle) */}
      <section className="bg-[#EFECE6] py-16 border-b border-[#0F2537]/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1D6F63]">
              The Data Lifecycle
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#0F2537]">
              What Happens to Your Personal Data Online
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dataLifecycleSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl border border-[#0F2537]/10 bg-[#FAF8F5] p-6"
              >
                <span className="font-serif text-2xl font-bold text-[#1D6F63]">{s.step}</span>
                <h3 className="mt-3 font-serif text-lg font-semibold text-[#0F2537]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0F2537]/75">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why India Introduced the DPDP Act */}
      <section className="bg-[#FAF8F5] py-16 border-b border-[#0F2537]/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-2xl border border-[#0F2537]/12 bg-white p-8 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1D6F63]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Constitutional Context</span>
                </div>
                <h2 className="mt-2 font-serif text-3xl font-bold text-[#0F2537]">
                  {whyDpdpIntroduced.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#0F2537]/80">
                  {whyDpdpIntroduced.summary}
                </p>
              </div>
              <div className="lg:col-span-6">
                <ul className="space-y-3">
                  {whyDpdpIntroduced.points.map((pt, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-lg bg-[#FAF8F5] p-3.5 text-sm text-[#0F2537]/85"
                    >
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#1D6F63]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Snapshot of Citizen Rights & Company Obligations */}
      <section className="bg-white py-16 border-b border-[#0F2537]/10">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1D6F63]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>For Citizens</span>
            </div>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#0F2537]">
              5 Core Rights Under the Act
            </h2>
            <ul className="mt-5 space-y-3">
              {citizenRights.map((r) => (
                <li key={r.id} className="border-l-2 border-[#1D6F63] pl-4">
                  <span className="text-sm font-semibold text-[#0F2537]">
                    {r.code}. {r.title}
                  </span>
                  <p className="mt-0.5 text-xs text-[#0F2537]/70">{r.simpleExplanation}</p>
                </li>
              ))}
            </ul>
            <Link
              to="/your-rights"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D6F63] hover:underline"
            >
              <span>Read examples &amp; take the quiz</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F2537]">
              <Building2 className="h-4 w-4" aria-hidden="true" />
              <span>For Companies (Data Fiduciaries)</span>
            </div>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#0F2537]">
              Key Legal Obligations
            </h2>
            <ul className="mt-5 space-y-3">
              {companyObligations.slice(0, 5).map((o) => (
                <li key={o.title} className="border-l-2 border-[#0F2537]/30 pl-4">
                  <span className="text-sm font-semibold text-[#0F2537]">{o.title}</span>
                  <p className="mt-0.5 text-xs text-[#0F2537]/70">{o.summary}</p>
                </li>
              ))}
            </ul>
            <Link
              to="/company-responsibilities"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2537] hover:underline"
            >
              <span>See all obligations &amp; children's rules</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Data Breach Consequences Highlight */}
      <section className="bg-[#0F2537] py-16 text-[#FAF8F5]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#C84B31]/20 px-3 py-1 text-xs font-semibold text-[#FAF8F5]">
            <AlertTriangle className="h-3.5 w-3.5 text-[#C84B31]" aria-hidden="true" />
            <span>{breachConsequenceHighlight.badge}</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl font-bold">
            {breachConsequenceHighlight.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF8F5]/80">
            {breachConsequenceHighlight.description}
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {breachConsequenceHighlight.stats.map((st) => (
              <div
                key={st.label}
                className="rounded-xl border border-white/15 bg-white/5 p-6"
              >
                <p className="font-serif text-2xl font-bold text-[#C84B31]">{st.figure}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#FAF8F5]/85">{st.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-8">
            <p className="text-sm text-[#FAF8F5]/85">
              Ready to learn how the law works in plain English?
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/understanding-the-act"
                className="rounded-lg bg-[#1D6F63] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D6F63]/90"
              >
                Understand the DPDP Act
              </Link>
              <Link
                to="/your-rights"
                className="rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] hover:bg-white/10"
              >
                Explore Your Rights
              </Link>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
