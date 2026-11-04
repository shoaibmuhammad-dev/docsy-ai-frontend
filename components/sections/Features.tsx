import React from "react";
import { Card } from "../ui/Card";
import { FiMessageSquare, FiShield, FiTarget } from "react-icons/fi";

const Features = () => {
  return (
    <section
      id="features"
      className="py-16 px-4 sm:px-6 bg-white border-y border-zinc-200"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
            Engineered for precision and document transparency
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-zinc-500">
            No hallucinations left unchecked. Trace every synthesized word to
            the original source page.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <Card className="p-6 space-y-4 shadow-xs hover:border-zinc-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center">
              <FiMessageSquare className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-zinc-900">
              Ask in plain language
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Zero prompt engineering needed. Query complex terminology, ask for
              quantitative comparisons, or request concise bullet summaries from
              dense 100-page documents.
            </p>
          </Card>

          {/* Feature 2 */}
          <Card className="p-6 space-y-4 shadow-xs hover:border-zinc-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center">
              <FiTarget className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-zinc-900">
              Answers with page citations
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Interactive citation pills in markdown answers jump directly to
              cited pages. The split-screen PDF reader pulses and highlights
              exact target pages automatically.
            </p>
          </Card>

          {/* Feature 3 */}
          <Card
            id="security"
            className="p-6 space-y-4 shadow-xs hover:border-zinc-300 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center">
              <FiShield className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-zinc-900">
              Private & secure
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Your contracts, resumes, and proprietary filings are isolated to
              your authenticated account. Files are never used for public model
              training.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Features;
