import Link from "next/link";
import React from "react";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { Button } from "../ui/Button";

const Hero = ({
  primaryHref,
  demoHref,
}: {
  primaryHref: string;
  demoHref: string;
}) => {
  return (
    <section className="pt-16 pb-14 px-4 sm:px-6 text-center max-w-4xl mx-auto">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-medium mb-6">
        <span className="w-2 h-2 rounded-full bg-indigo-600" />
        <span>Real-time semantic retrieval with page-level citations</span>
      </div>

      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 leading-tight">
        Chat with any PDF document, backed by verified page citations
      </h1>

      <p className="mt-5 text-base sm:text-lg text-zinc-600 max-w-2xl mx-auto leading-relaxed">
        Upload research surveys, lease contracts, and dense reports. Ask
        plain-language questions and inspect answers with clickable citation
        pills that snap your PDF directly to the source.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link href={primaryHref} className="w-full sm:w-auto">
          <Button
            variant="primary"
            size="lg"
            className="w-full sm:w-auto text-sm px-6 py-3"
            rightIcon={<FiArrowRight className="w-4 h-4" />}
          >
            Start chatting free
          </Button>
        </Link>
        <Link href={demoHref} className="w-full sm:w-auto">
          <Button
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto text-sm px-6 py-3"
          >
            Explore sample contract demo
          </Button>
        </Link>
      </div>

      <div className="mt-8 flex items-center justify-center gap-6 text-xs text-zinc-500">
        <span className="flex items-center gap-1.5">
          <FiCheck className="w-4 h-4 text-emerald-600" />
          <span>No credit card required</span>
        </span>
        <span aria-hidden="true">·</span>
        <span className="flex items-center gap-1.5">
          <FiCheck className="w-4 h-4 text-emerald-600" />
          <span>Up to 100 pages per PDF</span>
        </span>
        <span aria-hidden="true">·</span>
        <span className="flex items-center gap-1.5">
          <FiCheck className="w-4 h-4 text-emerald-600" />
          <span>Multi-document cross-examination</span>
        </span>
      </div>
    </section>
  );
};

export default Hero;
