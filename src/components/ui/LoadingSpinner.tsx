export default function LoadingSpinner({ message }: { message?: string }) {
  return (
    <div className="flex flex-col items-center gap-3 py-10">
      <div className="w-8 h-8 rounded-full animate-spin"
           style={{ border: "2px solid #e5e5e3", borderTopColor: "var(--ink)" }} />
      {message && (
        <p className="text-xs text-center max-w-xs" style={{ color: "#aaa" }}>{message}</p>
      )}
    </div>
  );
}
