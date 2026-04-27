"use client";

export type InputMode = "file" | "text";

interface Props {
  mode: InputMode;
  onChange: (mode: InputMode) => void;
}

export default function InputModeToggle({ mode, onChange }: Props) {
  return (
    <div className="flex rounded-lg overflow-hidden w-fit"
         style={{ border: "1px solid var(--border)", background: "#f3f2ef" }}>
      {(["file", "text"] as InputMode[]).map((m) => (
        <button
          key={m}
          type="button"
          onClick={() => onChange(m)}
          className="px-5 py-2 text-xs font-semibold tracking-wide transition-all duration-150"
          style={mode === m
            ? { background: "var(--ink)", color: "#fff" }
            : { background: "transparent", color: "#888" }}
        >
          {m === "file" ? "ファイルをアップロード" : "テキストを貼り付け"}
        </button>
      ))}
    </div>
  );
}
