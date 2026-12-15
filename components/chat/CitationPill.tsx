"use client";

import React, { useState, useRef, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { Citation, PdfDocument } from "@/lib/types";

interface CitationPillProps {
  index: number;
  citation?: Citation;
  document?: PdfDocument;
  onClick?: (page: number, docId?: string) => void;
}

export function CitationPill({
  index,
  citation,
  document: pdfDocument, // renamed so it doesn't shadow the global `document`
  onClick,
}: CitationPillProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(
    null,
  );
  const buttonRef = useRef<HTMLButtonElement>(null);

  const page = citation?.page || index;
  const docTitle =
    pdfDocument?.title ||
    (citation?.docId ? `Document (${citation.docId})` : "Document");

  // Measure the button and position the tooltip above it (viewport coords)
  useLayoutEffect(() => {
    if (!showTooltip || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    setCoords({
      top: rect.top - 6, // 6px gap above the button
      left: rect.left + rect.width / 2,
    });
  }, [showTooltip]);

  return (
    <span className="relative inline-block align-baseline mx-0.5">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => onClick?.(page, citation?.docId)}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onFocus={() => setShowTooltip(true)}
        onBlur={() => setShowTooltip(false)}
        className="inline-flex items-center justify-center min-w-[20px] h-[19px] px-1 text-[11px] font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 hover:text-indigo-900 border border-indigo-200/80 rounded-md cursor-pointer transition-all active:scale-95 select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-600"
        aria-label={`Citation ${index}: Page ${page} of ${docTitle}`}
      >
        {index}
      </button>

      {showTooltip &&
        coords &&
        typeof window !== "undefined" &&
        createPortal(
          <span
            role="tooltip"
            style={{ top: coords.top, left: coords.left }}
            className="fixed -translate-x-1/2 -translate-y-full px-2.5 py-1 text-[10px] font-medium text-white bg-zinc-900 rounded-md shadow-md whitespace-nowrap z-[99999] pointer-events-none"
          >
            Page {page} · {docTitle}
            <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-zinc-900" />
          </span>,
          window.document.body,
        )}
    </span>
  );
}
