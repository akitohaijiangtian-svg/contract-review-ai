import type { RiskLevel } from "@/types/analysis";
import { RISK_LABELS } from "@/lib/constants";

const STYLES: Record<RiskLevel, string> = {
  HIGH:   "bg-red-100 text-red-700 border-red-200",
  MEDIUM: "bg-orange-100 text-orange-700 border-orange-200",
  LOW:    "bg-yellow-100 text-yellow-700 border-yellow-200",
  INFO:   "bg-gray-100 text-gray-500 border-gray-200",
};

export default function RiskBadge({ level }: { level: RiskLevel }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border ${STYLES[level]}`}>
      {RISK_LABELS[level]}
    </span>
  );
}
