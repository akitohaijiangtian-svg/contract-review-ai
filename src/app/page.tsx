"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/ui/Logo";
import InputModeToggle, { InputMode } from "@/components/upload/InputModeToggle";
import FileUploadZone from "@/components/upload/FileUploadZone";
import TextPasteArea from "@/components/upload/TextPasteArea";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ErrorAlert from "@/components/ui/ErrorAlert";
import type { AnalyzeResponse } from "@/types/analysis";

const STEPS = [
  { n: "01", title: "契約書を入力", body: "PDF・Word をアップロード、またはテキストを直接貼り付け" },
  { n: "02", title: "AI が精査", body: "Gemini 2.5 Pro が4つの法律観点から条項を分析（30〜60秒）" },
  { n: "03", title: "レポートを確認", body: "リスク別に色分けされた指摘一覧を確認し、Markdown で保存" },
];

const CATEGORIES = [
  { name: "消費者契約法", tag: "CCL", items: ["損害賠償の全部免責", "違約金・解約金の過大設定", "消費者を一方的に不利にする条項"] },
  { name: "特定商取引法", tag: "SCA", items: ["クーリングオフ規定の欠如", "返品・解約条件の不明確さ", "誇大広告・不当な勧誘"] },
  { name: "民法・一般条項", tag: "CC",  items: ["損害賠償範囲の過度な制限", "解除条件の一方的偏り", "不可抗力条項の過広な定義"] },
  { name: "個人情報保護法", tag: "PIP", items: ["利用目的が不特定・不明示", "第三者提供の同意取得漏れ", "越境移転の適切性"] },
];

const SAMPLE = [
  { badge: "高リスク", cls: "bg-red-100 text-red-700 border-red-200",   issue: "損害賠償責任の全部免責条項",             law: "消費者契約法 第8条" },
  { badge: "高リスク", cls: "bg-red-100 text-red-700 border-red-200",   issue: "個人情報の第三者提供：同意取得が不明確", law: "個人情報保護法 第27条" },
  { badge: "中リスク", cls: "bg-orange-100 text-orange-700 border-orange-200", issue: "解除条件が事業者に一方的に有利",   law: "民法 第541条" },
  { badge: "低リスク", cls: "bg-yellow-100 text-yellow-700 border-yellow-200", issue: "不可抗力の定義範囲が広すぎる",     law: "民法・一般条項" },
];

export default function HomePage() {
  const router = useRouter();
  const [mode, setMode] = useState<InputMode>("file");
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (mode === "file" && !file) { setError("ファイルを選択してください。"); return; }
    if (mode === "text" && text.trim().length < 50) { setError("50文字以上のテキストを入力してください。"); return; }

    setLoading(true);
    try {
      const fd = new FormData();
      if (mode === "file" && file) { fd.append("file", file); fd.append("fileName", file.name); }
      else { fd.append("text", text); fd.append("fileName", "貼り付けテキスト"); }

      const res = await fetch("/api/analyze", { method: "POST", body: fd });
      const data: AnalyzeResponse = await res.json();
      if (!data.success) { setError(data.error); return; }
      sessionStorage.setItem("analysisResult", JSON.stringify(data.result));
      router.push("/results");
    } catch {
      setError("ネットワークエラーが発生しました。");
    } finally {
      setLoading(false);
    }
  }

  const canSubmit = !loading && (mode === "file" ? !!file : text.trim().length >= 50);

  return (
    <div className="min-h-screen" style={{ background: "var(--mist)" }}>

      {/* ── Hero / Header ─────────────────────────────────────── */}
      <header className="dot-grid" style={{ background: "var(--paper)", borderBottom: "1px solid var(--border)" }}>
        <div className="mx-auto max-w-3xl px-6 pt-12 pb-10">
          {/* Top row: text left, logo right */}
          <div className="flex items-center justify-between gap-6 mb-8">
            <div className="flex-1">
              {/* eyebrow */}
              <p className="font-mono text-xs tracking-widest uppercase mb-4 fade-up"
                 style={{ color: "var(--gold)", opacity: 0.9 }}>
                Legal AI · Powered by Gemini 2.5 Pro
              </p>

              {/* title */}
              <h1 className="font-display text-4xl font-light leading-tight mb-3 fade-up fade-up-1"
                  style={{ color: "var(--ink)" }}>
                契約書を、<br />
                <span className="italic" style={{ color: "var(--gold)" }}>法律の目</span>でレビュー
              </h1>

              {/* subtitle */}
              <p className="text-sm leading-relaxed fade-up fade-up-2"
                 style={{ color: "#888" }}>
                消費者契約法 · 特定商取引法 · 民法 · 個人情報保護法 の4観点から<br />
                リスク条項を自動検出し、根拠条文・推奨対応まで提示します
              </p>
            </div>

            {/* Logo */}
            <div className="shrink-0 fade-up fade-up-2 hidden sm:block">
              <Logo size={160} />
            </div>
          </div>

          {/* Upload card */}
          <div className="fade-up fade-up-3 rounded-2xl p-6"
               style={{ background: "var(--mist)", border: "1px solid var(--border)" }}>
            <form onSubmit={handleSubmit} className="space-y-4">
              <InputModeToggle mode={mode} onChange={(m) => { setMode(m); setError(null); }} />

              {mode === "file"
                ? <FileUploadZone file={file} onChange={(f) => { setFile(f); setError(null); }} />
                : <TextPasteArea value={text} onChange={(v) => { setText(v); setError(null); }} />
              }

              {error && <ErrorAlert message={error} />}

              {loading ? (
                <LoadingSpinner message="AIが契約書を分析中です…（30〜60秒）" />
              ) : (
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="w-full rounded-xl py-3.5 text-sm font-semibold tracking-wide transition-all duration-200"
                  style={canSubmit
                    ? { background: "var(--ink)", color: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.18)" }
                    : { background: "#e5e5e3", color: "#666", cursor: "not-allowed" }}
                >
                  レビューを開始する →
                </button>
              )}
            </form>
            <p className="mt-3 text-center text-xs" style={{ color: "#bbb" }}>
              ファイルはサーバーに保存されません
            </p>
          </div>
        </div>
      </header>

      {/* ── Body ─────────────────────────────────────────────── */}
      <main className="mx-auto max-w-3xl px-6 py-10 space-y-12">

        {/* How to */}
        <section>
          <p className="font-mono text-xs tracking-widest uppercase mb-5"
             style={{ color: "var(--gold)" }}>How it works</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {STEPS.map((s) => (
              <div key={s.n} className="rounded-xl p-5"
                   style={{ background: "var(--paper)", border: "1px solid var(--border)" }}>
                <p className="font-display text-3xl font-light mb-3"
                   style={{ color: "var(--ink-3)", opacity: 0.25 }}>{s.n}</p>
                <p className="text-sm font-semibold mb-1" style={{ color: "var(--ink)" }}>{s.title}</p>
                <p className="text-xs leading-relaxed" style={{ color: "#777" }}>{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section>
          <p className="font-mono text-xs tracking-widest uppercase mb-5"
             style={{ color: "var(--gold)" }}>Analysis scope</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CATEGORIES.map((cat) => (
              <div key={cat.name} className="rounded-xl p-4"
                   style={{ background: "var(--paper)", border: "1px solid var(--border)" }}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-xs px-2 py-0.5 rounded"
                        style={{ background: "var(--ink)", color: "var(--gold-lt)" }}>
                    {cat.tag}
                  </span>
                  <span className="text-sm font-semibold" style={{ color: "var(--ink)" }}>{cat.name}</span>
                </div>
                <ul className="space-y-1.5">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-1.5 text-xs" style={{ color: "#666" }}>
                      <span className="mt-1 shrink-0 w-1 h-1 rounded-full"
                            style={{ background: "var(--gold)", display: "inline-block" }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Sample output */}
        <section>
          <p className="font-mono text-xs tracking-widest uppercase mb-2"
             style={{ color: "var(--gold)" }}>Sample output</p>
          <p className="text-xs mb-4" style={{ color: "#888" }}>
            分析後はこのような形で表示されます（各行をクリックで詳細・根拠条文・推奨対応を展開）
          </p>
          <div className="rounded-xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
            {/* mock header */}
            <div className="flex items-center justify-between px-5 py-3"
                 style={{ background: "#fff1f1", borderBottom: "1px solid #fecaca" }}>
              <div>
                <p className="text-xs" style={{ color: "#aaa" }}>サンプル</p>
                <p className="text-sm font-semibold" style={{ color: "var(--ink)" }}>利用規約</p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full border bg-red-100 text-red-700 border-red-200">
                総合: 高リスク
              </span>
            </div>
            {/* mock rows */}
            <div style={{ background: "var(--paper)" }}>
              {SAMPLE.map((row, i) => (
                <div key={i}
                     className="flex items-center gap-3 px-5 py-3 text-sm"
                     style={{ borderBottom: i < SAMPLE.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <span className={`shrink-0 text-xs font-semibold px-2 py-0.5 rounded-full border ${row.cls}`}>
                    {row.badge}
                  </span>
                  <span className="flex-1" style={{ color: "var(--ink)" }}>{row.issue}</span>
                  <span className="font-mono text-xs shrink-0 hidden sm:block" style={{ color: "#aaa" }}>
                    {row.law}
                  </span>
                </div>
              ))}
            </div>
            <div className="px-5 py-2.5 text-center text-xs" style={{ background: "#f9f9f7", color: "#aaa" }}>
              クリックで解説 · 根拠条文 · 推奨対応を表示
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <p className="text-center text-xs pb-6" style={{ color: "#888" }}>
          本ツールはAIによる参考情報です。法的判断は弁護士等の専門家にご相談ください。
        </p>

      </main>
    </div>
  );
}
