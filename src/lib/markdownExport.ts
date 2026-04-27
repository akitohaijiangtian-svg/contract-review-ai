import type { AnalysisResult } from "@/types/analysis";
import { RISK_LABELS } from "./constants";

export function toMarkdown(result: AnalysisResult): string {
  const date = new Date(result.analyzedAt).toLocaleString("ja-JP");
  const lines: string[] = [];

  lines.push(`# 契約書レビューレポート`);
  lines.push(`\n> 分析日時: ${date}  `);
  lines.push(`> 文書名: ${result.documentTitle}  `);
  lines.push(`> 総合リスク: **${RISK_LABELS[result.overallRisk]}**  `);
  lines.push(`> 文字数: ${result.rawTextLength.toLocaleString()}文字`);
  lines.push(`\n## 総合サマリー\n\n${result.executiveSummary}`);

  for (const category of result.categories) {
    lines.push(
      `\n---\n\n## ${category.categoryName}  \nリスク: **${RISK_LABELS[category.overallRisk]}**`
    );
    lines.push(`\n${category.summary}`);

    if (category.findings.length === 0) {
      lines.push(`\n問題点は見つかりませんでした。`);
      continue;
    }

    for (const finding of category.findings) {
      lines.push(`\n### [${RISK_LABELS[finding.riskLevel]}] ${finding.issue}`);
      lines.push(`\n**該当条項**\n> ${finding.clause}`);
      lines.push(`\n**解説**\n${finding.explanation}`);
      lines.push(`\n**推奨対応**\n${finding.recommendation}`);
      if (finding.articleReference) {
        lines.push(`\n**根拠条文**: ${finding.articleReference}`);
      }
    }
  }

  lines.push(
    `\n---\n\n> ⚠️ 本レポートはAIによる参考情報です。法的判断は専門家にご相談ください。`
  );

  return lines.join("\n");
}
