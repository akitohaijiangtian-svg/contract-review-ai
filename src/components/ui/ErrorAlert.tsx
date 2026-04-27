export default function ErrorAlert({ message }: { message: string }) {
  return (
    <div className="rounded-lg px-4 py-3 flex items-start gap-2.5"
         style={{ background: "#fff1f1", border: "1px solid #fecaca" }}>
      <span style={{ color: "#ef4444", fontSize: "13px" }}>⚠</span>
      <p className="text-xs leading-relaxed" style={{ color: "#b91c1c" }}>{message}</p>
    </div>
  );
}
