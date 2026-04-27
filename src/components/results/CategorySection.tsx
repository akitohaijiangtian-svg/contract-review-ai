import type { CategoryResult } from "@/types/analysis";
import RiskBadge from "./RiskBadge";
import FindingCard from "./FindingCard";

export default function CategorySection({ category }: { category: CategoryResult }) {
  return (
    <section className="rounded-2xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
      {/* Category header */}
      <div className="flex items-center gap-3 px-5 py-3.5"
           style={{ background: "var(--paper)", borderBottom: "1px solid var(--border)" }}>
        <h3 className="text-sm font-semibold flex-1" style={{ color: "var(--ink)" }}>
          {category.categoryName}
        </h3>
        {category.findings.length > 0 && (
          <span className="font-mono text-xs" style={{ color: "#bbb" }}>
            {category.findings.length}件
          </span>
        )}
        <RiskBadge level={category.overallRisk} />
      </div>

      {/* Body */}
      <div className="px-5 py-4 space-y-3" style={{ background: "#fafaf8" }}>
        <p className="text-xs leading-relaxed" style={{ color: "#777" }}>{category.summary}</p>

        {category.findings.length === 0 ? (
          <p className="text-xs italic" style={{ color: "#bbb" }}>問題点は見つかりませんでした。</p>
        ) : (
          <div className="space-y-2.5">
            {category.findings.map((f) => (
              <FindingCard key={f.id} finding={f} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
