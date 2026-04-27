import type { CategoryKey, RiskLevel } from "@/types/analysis";

export const CATEGORY_NAMES: Record<CategoryKey, string> = {
  consumerContractAct: "消費者契約法",
  specifiedCommercialAct: "特定商取引法",
  civilCode: "民法・一般条項",
  personalInfoProtection: "個人情報保護法",
};

export const CATEGORY_ORDER: CategoryKey[] = [
  "consumerContractAct",
  "specifiedCommercialAct",
  "civilCode",
  "personalInfoProtection",
];

export const RISK_LABELS: Record<RiskLevel, string> = {
  HIGH: "高リスク",
  MEDIUM: "中リスク",
  LOW: "低リスク",
  INFO: "情報",
};

export const RISK_COLORS: Record<
  RiskLevel,
  { text: string; bg: string; border: string; badge: string }
> = {
  HIGH: {
    text: "text-[var(--color-risk-high)]",
    bg: "bg-[var(--color-risk-high-bg)]",
    border: "border-[var(--color-risk-high-border)]",
    badge: "bg-red-100 text-red-700 border border-red-300",
  },
  MEDIUM: {
    text: "text-[var(--color-risk-medium)]",
    bg: "bg-[var(--color-risk-medium-bg)]",
    border: "border-[var(--color-risk-medium-border)]",
    badge: "bg-orange-100 text-orange-700 border border-orange-300",
  },
  LOW: {
    text: "text-[var(--color-risk-low)]",
    bg: "bg-[var(--color-risk-low-bg)]",
    border: "border-[var(--color-risk-low-border)]",
    badge: "bg-yellow-100 text-yellow-700 border border-yellow-300",
  },
  INFO: {
    text: "text-[var(--color-risk-info)]",
    bg: "bg-[var(--color-risk-info-bg)]",
    border: "border-[var(--color-risk-info-border)]",
    badge: "bg-gray-100 text-gray-600 border border-gray-300",
  },
};

export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB
export const MAX_TEXT_LENGTH = 200_000;
export const MIN_EXTRACTED_LENGTH = 100;
