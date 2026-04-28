"use client";

import { useRef, useState } from "react";

interface Props {
  file: File | null;
  onChange: (file: File | null) => void;
}

export default function FileUploadZone({ file, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) onChange(dropped);
  }

  return (
    <div className="w-full">
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className="cursor-pointer rounded-xl p-10 flex flex-col items-center gap-3 text-center transition-all duration-200"
        style={{
          border: `2px dashed ${isDragging ? "var(--ink)" : "var(--border)"}`,
          background: isDragging ? "rgba(13,15,20,0.04)" : "#fafaf8",
        }}
      >
        <span className="text-3xl" style={{ opacity: 0.4 }}>📄</span>
        <div>
          <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>
            ドラッグ&ドロップ
          </p>
          <p className="text-xs mt-0.5" style={{ color: "#aaa" }}>
            またはクリックしてファイルを選択
          </p>
        </div>
        <p className="text-xs font-mono" style={{ color: "#bbb" }}>PDF · DOCX · 最大10MB</p>
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.docx"
          aria-label="契約書ファイルを選択（PDF・DOCX、最大10MB）"
          className="hidden"
          onChange={(e) => onChange(e.target.files?.[0] ?? null)}
        />
      </div>

      {file && (
        <div className="mt-2 flex items-center justify-between rounded-lg px-4 py-2.5"
             style={{ background: "#f0fdf4", border: "1px solid #bbf7d0" }}>
          <span className="text-sm font-medium" style={{ color: "#166534" }}>
            ✓ {file.name}
            <span className="font-normal ml-2 text-xs" style={{ color: "#4ade80" }}>
              {(file.size / 1024).toFixed(0)} KB
            </span>
          </span>
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-label={`ファイルを削除`}
            className="text-xs ml-3 transition-colors file-remove-btn"
          >
            削除
          </button>
        </div>
      )}
    </div>
  );
}
