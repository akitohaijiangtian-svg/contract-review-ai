"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { AnalysisResult } from "@/types/analysis";
import AnalysisReport from "@/components/results/AnalysisReport";
import DownloadButton from "@/components/results/DownloadButton";

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("analysisResult");
    if (!stored) { router.replace("/"); return; }
    try { setResult(JSON.parse(stored)); }
    catch { router.replace("/"); }
  }, [router]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--mist)" }}>
        <div className="w-8 h-8 rounded-full animate-spin"
             style={{ border: "3px solid #ddd", borderTopColor: "var(--ink)" }} />
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--mist)" }}>
      {/* Sticky header */}
      <header className="sticky top-0 z-20 px-6 py-3"
              style={{ background: "var(--paper)", borderBottom: "1px solid var(--border)" }}>
        <div className="mx-auto max-w-3xl flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-display italic text-lg font-light"
                  style={{ color: "var(--gold)" }}>⚖</span>
            <span className="text-sm font-medium" style={{ color: "var(--ink)" }}>契約書 AI レビュー</span>
          </Link>
          <div className="flex items-center gap-2">
            <DownloadButton result={result} />
            <Link
              href="/"
              className="rounded-lg px-4 py-2 text-sm font-medium transition-colors"
              style={{ background: "var(--mist)", color: "var(--ink)", border: "1px solid var(--border)" }}
            >
              ← 新しい契約書
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-8 space-y-4">
        <AnalysisReport result={result} />
        <p className="text-center text-xs pt-4 pb-8" style={{ color: "#aaa" }}>
          本レポートはAIによる参考情報です。法的判断は弁護士等の専門家にご相談ください。
        </p>
      </main>
    </div>
  );
}
