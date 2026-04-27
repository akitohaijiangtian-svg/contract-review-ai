"use client";

import { useState } from "react";
import type { Finding } from "@/types/analysis";
import RiskBadge from "./RiskBadge";

export default function FindingCard({ finding }: { finding: Finding }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl overflow-hidden transition-all duration-200"
         style={{ border: "1px solid var(--border)", background: "var(--paper)" }}>
      <button type="button" onClick={() => setOpen((v) => !v)}
              className="w-full text-left px-4 py-3 flex items-start gap-3">
        <RiskBadge level={finding.riskLevel} />
        <span className="flex-1 text-sm font-medium" style={{ color: "var(--ink)" }}>
          {finding.issue}
        </span>
        <span className="font-mono text-xs shrink-0 mt-0.5" style={{ color: "#ccc" }}>
          {open ? "▲" : "▼"}
        </span>
      </button>

      {/* Clause preview (always visible) */}
      <p className="px-4 pb-3 text-xs line-clamp-1" style={{ color: "#aaa", borderTop: "none" }}>
        {finding.clause}
      </p>

      {/* Expanded detail */}
      {open && (
        <div className="px-4 pb-4 space-y-3"
             style={{ borderTop: "1px solid var(--border)", paddingTop: "12px" }}>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider mb-1.5" style={{ color: "var(--gold)" }}>
              該当条項
            </p>
            <blockquote className="text-xs leading-relaxed pl-3 italic"
                        style={{ color: "#555", borderLeft: "2px solid var(--border)" }}>
              {finding.clause}
            </blockquote>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider mb-1.5" style={{ color: "var(--gold)" }}>
              解説
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "#555" }}>{finding.explanation}</p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider mb-1.5" style={{ color: "var(--gold)" }}>
              推奨対応
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "#555" }}>{finding.recommendation}</p>
          </div>
          {finding.articleReference && (
            <p className="font-mono text-xs px-3 py-1.5 rounded"
               style={{ background: "#f5f3ef", color: "#888", border: "1px solid var(--border)" }}>
              {finding.articleReference}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
