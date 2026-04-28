export default function Logo({ size = 180 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="logo-title"
    >
      <title id="logo-title">契約書AIレビュー ロゴ</title>
      {/* Outer circle */}
      <circle cx="90" cy="90" r="84" stroke="#b8860b" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.3" />

      {/* Fulcrum vertical pole */}
      <line x1="90" y1="58" x2="90" y2="130" stroke="#0d0f14" strokeWidth="2" strokeLinecap="round" />

      {/* Base */}
      <line x1="72" y1="130" x2="108" y2="130" stroke="#0d0f14" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="78" y1="136" x2="102" y2="136" stroke="#b8860b" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />

      {/* Beam — slightly tilted for dynamism */}
      <line x1="46" y1="73" x2="134" y2="68" stroke="#0d0f14" strokeWidth="2" strokeLinecap="round" />

      {/* Pivot dot */}
      <circle cx="90" cy="70" r="3" fill="#b8860b" />

      {/* Left pan */}
      <line x1="46" y1="73" x2="46" y2="88" stroke="#0d0f14" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M34 88 Q46 96 58 88" stroke="#0d0f14" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Right pan */}
      <line x1="134" y1="68" x2="134" y2="83" stroke="#0d0f14" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M122 83 Q134 91 146 83" stroke="#0d0f14" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* AI dot accent */}
      <circle cx="134" cy="68" r="3" fill="#b8860b" opacity="0.5" />
      <circle cx="46" cy="73" r="3" fill="#b8860b" opacity="0.5" />

      {/* Subtle text */}
      <text
        x="90" y="158"
        textAnchor="middle"
        fontSize="9"
        letterSpacing="4"
        fill="#b8860b"
        fontFamily="monospace"
        opacity="0.7"
      >
        AI REVIEW
      </text>
    </svg>
  );
}
