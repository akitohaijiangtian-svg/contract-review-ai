export type RiskLevel = "HIGH" | "MEDIUM" | "LOW" | "INFO";

export interface Finding {
  id: string;
  riskLevel: RiskLevel;
  clause: string;
  issue: string;
  explanation: string;
  recommendation: string;
  articleReference?: string;
}

export type CategoryKey =
  | "consumerContractAct"
  | "specifiedCommercialAct"
  | "civilCode"
  | "personalInfoProtection";

export interface CategoryResult {
  categoryKey: CategoryKey;
  categoryName: string;
  overallRisk: RiskLevel;
  findings: Finding[];
  summary: string;
}

export interface AnalysisResult {
  analyzedAt: string;
  documentTitle: string;
  overallRisk: RiskLevel;
  executiveSummary: string;
  categories: CategoryResult[];
  rawTextLength: number;
}

export interface GeminiResponsePayload {
  documentTitle: string;
  overallRisk: RiskLevel;
  executiveSummary: string;
  categories: CategoryResult[];
}

export type AnalyzeResponse =
  | { success: true; result: AnalysisResult }
  | { success: false; error: string };
