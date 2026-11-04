import React from "react";
import { FiArrowRight } from "react-icons/fi";
import { CitationPill } from "../chat/CitationPill";

const StaticPreview = () => {
  return (
    <section
      id="preview"
      className="px-4 sm:px-6 pb-20 max-w-6xl mx-auto w-full"
    >
      <div className="rounded-2xl border border-zinc-200 bg-white shadow-xl overflow-hidden">
        {/* Mock Window Header */}
        <div className="h-11 bg-zinc-100 border-b border-zinc-200 px-4 flex items-center justify-between text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400/80" />
              <div className="w-3 h-3 rounded-full bg-amber-400/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
            </div>
            <span className="ml-3 font-semibold text-zinc-800">
              Deep Learning & Transformer Survey 2025.pdf
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-medium border border-emerald-200 text-[10px]">
              Ready (34 pages)
            </span>
          </div>
        </div>

        {/* Split View Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
          {/* Chat side (7 cols) */}
          <div className="lg:col-span-7 p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-200 bg-zinc-50/40 space-y-4">
            <div className="space-y-4">
              {/* User Bubble */}
              <div className="flex justify-end">
                <div className="max-w-md rounded-2xl rounded-tr-xs bg-indigo-600 text-white px-4 py-2.5 shadow-xs text-xs sm:text-sm">
                  What are the key breakthroughs in linear attention mechanisms
                  discussed in Section 3?
                </div>
              </div>

              {/* Assistant Bubble */}
              <div className="bg-white border border-zinc-200 rounded-2xl p-4 sm:p-5 shadow-xs text-xs sm:text-sm text-zinc-800 space-y-3">
                <p className="leading-relaxed">
                  Section 3 highlights sub-quadratic variants that mitigate the
                  traditional memory bottleneck{" "}
                  <CitationPill
                    index={1}
                    citation={{
                      index: 1,
                      docId: "doc-1",
                      chunkId: "1",
                      page: 7,
                    }}
                  />
                  .
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs">
                  <li>
                    <strong>State Space Model Hybrids</strong>: Combining
                    structured matrices with selective gating{" "}
                    <CitationPill
                      index={1}
                      citation={{
                        index: 1,
                        docId: "doc-1",
                        chunkId: "1",
                        page: 7,
                      }}
                    />
                    .
                  </li>
                  <li>
                    <strong>Hardware-Aware Chunking</strong>: Block-diagonal
                    computations directly on GPU SRAM{" "}
                    <CitationPill
                      index={2}
                      citation={{
                        index: 2,
                        docId: "doc-1",
                        chunkId: "2",
                        page: 9,
                      }}
                    />
                    .
                  </li>
                </ul>
                <div className="pt-2 border-t border-zinc-100 flex items-center gap-2 flex-wrap text-xs text-zinc-500">
                  <span className="text-[11px] font-semibold text-zinc-400 uppercase">
                    Sources:
                  </span>
                  <span className="px-2 py-0.5 bg-zinc-100 text-zinc-700 rounded-lg border border-zinc-200">
                    [1] Page 7
                  </span>
                  <span className="px-2 py-0.5 bg-zinc-100 text-zinc-700 rounded-lg border border-zinc-200">
                    [2] Page 9
                  </span>
                </div>
              </div>
            </div>

            {/* Mock Composer */}
            <div className="relative border border-zinc-200 rounded-xl bg-white p-2.5 flex items-center justify-between text-xs text-zinc-400">
              <span>Ask anything about Transformer Survey...</span>
              <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                <FiArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* PDF side (5 cols) */}
          <div className="lg:col-span-5 bg-zinc-100/90 p-6 flex flex-col items-center justify-center">
            <div className="w-full max-w-xs bg-white rounded-xl shadow-lg border border-zinc-200 p-5 space-y-4 ring-2 ring-indigo-600 ring-offset-2">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                <span className="text-[10px] font-bold text-indigo-700 uppercase">
                  Cited Page 7
                </span>
                <span className="text-[10px] text-zinc-400">
                  Section 3.1 Linear Attention
                </span>
              </div>
              <div className="space-y-2">
                <div className="h-3 w-3/4 bg-zinc-800 rounded" />
                <div className="h-2 w-full bg-zinc-200 rounded" />
                <div className="h-2 w-full bg-zinc-200 rounded" />
                <div className="h-2 w-4/5 bg-zinc-200 rounded" />
              </div>
              <div className="p-2.5 bg-indigo-50/60 border border-indigo-100 rounded-lg space-y-1.5">
                <div className="h-2 w-1/3 bg-indigo-300 rounded" />
                <div className="h-2 w-full bg-indigo-200 rounded" />
                <div className="h-2 w-2/3 bg-indigo-200 rounded" />
              </div>
              <div className="pt-2 border-t border-zinc-100 flex items-center justify-between text-[10px] text-zinc-400">
                <span>Deep Learning Survey</span>
                <span>Page 7 of 34</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StaticPreview;
