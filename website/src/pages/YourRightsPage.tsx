import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileSearch,
  Eraser,
  ToggleLeft,
  MessageSquareWarning,
  UserCheck,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from "lucide-react";
import { citizenRights, rightsQuizQuestions } from "../data/rightsData";

const rightIcons: Record<string, typeof FileSearch> = {
  access: FileSearch,
  "correction-erasure": Eraser,
  "withdraw-consent": ToggleLeft,
  "grievance-redressal": MessageSquareWarning,
  nominate: UserCheck,
};

export default function YourRightsPage() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const totalAnswered = Object.keys(answers).length;
  const score = rightsQuizQuestions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  function selectAnswer(questionId: number, optionIndex: number) {
    if (answers[questionId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  }

  function resetQuiz() {
    setAnswers({});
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
            Chapter III &amp; Section 6 • Citizen Protections
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#0F2537] sm:text-4xl">
            Your 5 Digital Rights Under Indian Law
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#0F2537]/80">
            As a Data Principal, the DPDP Act, 2023 gives you five concrete powers over companies
            and apps that hold your personal information.
          </p>
        </div>
      </section>

      {/* 5 Visually Distinct Right Sections */}
      <section className="mx-auto max-w-6xl space-y-8 px-4 pt-12 sm:px-6">
        {citizenRights.map((right, idx) => {
          const Icon = rightIcons[right.id] || FileSearch;
          const isAlt = idx % 2 === 1;
          return (
            <article
              key={right.id}
              className={`rounded-2xl border border-[#0F2537]/12 p-6 sm:p-8 ${
                isAlt ? "bg-[#EFECE6]/55" : "bg-white"
              }`}
            >
              <div className="grid gap-8 lg:grid-cols-12">
                {/* Left Column: Title + Diagram */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F2537] font-serif text-lg font-bold text-[#FAF8F5]">
                      {right.code}
                    </span>
                    <span className="rounded-full bg-[#1D6F63]/10 px-3 py-1 text-xs font-semibold text-[#1D6F63]">
                      {right.sectionRef}
                    </span>
                  </div>

                  <h2 className="mt-4 font-serif text-2xl font-bold text-[#0F2537]">
                    {right.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#0F2537]/85">
                    {right.simpleExplanation}
                  </p>

                  {/* Mini Visual Flow Diagram */}
                  <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#1D6F63]/20 bg-[#FAF8F5] p-3.5">
                    <Icon className="h-5 w-5 shrink-0 text-[#1D6F63]" aria-hidden="true" />
                    <span className="text-xs font-semibold text-[#0F2537]">
                      {right.diagramLabel}
                    </span>
                  </div>
                </div>

                {/* Right Column: Example, Why It Matters, How to Exercise */}
                <div className="grid gap-4 sm:grid-cols-1 lg:col-span-7">
                  <div className="rounded-xl border border-[#0F2537]/10 bg-[#FAF8F5] p-4">
                    <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#1D6F63]">
                      Everyday Indian Example
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#0F2537]/85">
                      {right.indianExample}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#0F2537]/10 bg-[#FAF8F5] p-4">
                      <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
                        Why It Matters
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#0F2537]/80">
                        {right.whyItMatters}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#0F2537]/10 bg-[#FAF8F5] p-4">
                      <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#0F2537]/70">
                        How to Exercise It
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#0F2537]/80">
                        {right.howToExercise}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Interactive Quiz: Do You Know Your Digital Rights? */}
      <section className="mx-auto max-w-4xl px-4 pt-16 sm:px-6">
        <div className="rounded-2xl border border-[#0F2537]/15 bg-white p-6 sm:p-10 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0F2537]/10 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1D6F63]">
                Self-Check Quiz
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#0F2537] sm:text-3xl">
                Do You Know Your Digital Rights?
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-[#EFECE6] px-3.5 py-1.5 text-sm font-semibold text-[#0F2537]">
                Score: {score} / {rightsQuizQuestions.length}
              </span>
              {totalAnswered > 0 && (
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#0F2537]/15 px-3 py-1.5 text-xs font-semibold text-[#0F2537] hover:bg-[#EFECE6]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-8 space-y-8">
            {rightsQuizQuestions.map((q, qIdx) => {
              const chosen = answers[q.id];
              const isAnswered = chosen !== undefined;
              return (
                <div key={q.id} className="border-b border-[#0F2537]/10 pb-6 last:border-b-0 last:pb-0">
                  <p className="font-serif text-lg font-semibold text-[#0F2537]">
                    {qIdx + 1}. {q.question}
                  </p>

                  <div className="mt-3 space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = optIdx === q.correctIndex;
                      const isSelected = chosen === optIdx;
                      let btnStyle =
                        "border-[#0F2537]/15 bg-[#FAF8F5] text-[#0F2537] hover:bg-[#EFECE6]";

                      if (isAnswered) {
                        if (isCorrect) {
                          btnStyle = "border-[#1D6F63] bg-[#1D6F63]/10 text-[#0F2537] font-medium";
                        } else if (isSelected) {
                          btnStyle = "border-[#C84B31] bg-[#C84B31]/10 text-[#0F2537]";
                        } else {
                          btnStyle = "border-[#0F2537]/10 bg-[#FAF8F5] text-[#0F2537]/50";
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => selectAnswer(q.id, optIdx)}
                          className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {isAnswered && isCorrect && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D6F63]" />
                          )}
                          {isAnswered && isSelected && !isCorrect && (
                            <XCircle className="h-4 w-4 shrink-0 text-[#C84B31]" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`mt-3 rounded-lg p-3.5 text-xs leading-relaxed ${
                        chosen === q.correctIndex
                          ? "bg-[#1D6F63]/10 text-[#0F2537]"
                          : "bg-[#C84B31]/10 text-[#0F2537]"
                      }`}
                    >
                      <strong>
                        {chosen === q.correctIndex ? "Correct: " : "Explanation: "}
                      </strong>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
