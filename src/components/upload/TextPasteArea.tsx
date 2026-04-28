"use client";

const MAX_DISPLAY = 200_000;

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function TextPasteArea({ value, onChange }: Props) {
  return (
    <div className="w-full">
      <label
        htmlFor="contract-text"
        className="block text-xs font-semibold mb-1.5"
        style={{ color: "var(--ink)" }}
      >
        契約書テキスト
        <span className="ml-1.5 font-normal" style={{ color: "#888" }}>
          （50文字以上）
        </span>
      </label>
      <textarea
        id="contract-text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="契約書のテキストをここに貼り付けてください..."
        rows={14}
        maxLength={MAX_DISPLAY}
        className="w-full rounded-xl border border-gray-300 bg-white p-4 text-sm text-gray-800 placeholder-gray-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 resize-y"
      />
      <p className="mt-1 text-right text-xs text-gray-400">
        {value.length.toLocaleString()} / {MAX_DISPLAY.toLocaleString()} 文字
      </p>
    </div>
  );
}
