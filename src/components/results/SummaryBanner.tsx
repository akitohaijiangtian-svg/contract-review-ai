import type { AnalysisResult } from "@/types/analysis";
import { RISK_LABELS } from "@/lib/constants";
import RiskBadge from "./RiskBadge";

export default function SummaryBanner({ result }: { result: AnalysisResult }) {
  const date = new Date(result.analyzedAt).toLocaleString("ja-JP");

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
      {/* Top bar */}
      <div className="px-6 py-4 flex items-start justify-between gap-4 flex-wrap"
           style={{ background: "var(--mist)", borderBottom: "1px solid var(--border)" }}>
        <div>
          <p className="font-mono text-xs mb-1" style={{ color: "#bbb" }}>{date}</p>
          <h2 className="font-display text-xl font-light" style={{ color: "var(--ink)" }}>{result.documentTitle}</h2>
        </div>
        <div className="flex items-center gap-2 pt-1">
          <span className="text-xs" style={{ color: "#aaa" }}>総合リスク</span>
          <RiskBadge level={result.overallRisk} />
        </div>
      </div>

      {/* Summary body */}
      <div className="px-6 py-5" style={{ background: "var(--paper)" }}>
        <p className="font-mono text-xs uppercase tracking-wider mb-2" style={{ color: "var(--gold)" }}>
          Executive Summary
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "#444" }}>
          {result.executiveSummary}
        </p>
        <p className="mt-3 font-mono text-xs" style={{ color: "#ccc" }}>
          {result.rawTextLength.toLocaleString()} 文字を分析
        </p>
      </div>
    </div>
  );
}
