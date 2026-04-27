"use client";

import type { AnalysisResult } from "@/types/analysis";
import { toMarkdown } from "@/lib/markdownExport";

export default function DownloadButton({ result }: { result: AnalysisResult }) {
  function handleDownload() {
    const md = toMarkdown(result);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `契約書レビュー_${result.documentTitle}_${new Date(result.analyzedAt).toLocaleDateString("ja-JP").replace(/\//g, "-")}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors"
      style={{ background: "var(--mist)", color: "var(--ink)", border: "1px solid var(--border)" }}
    >
      ↓ MD 保存
    </button>
  );
}
