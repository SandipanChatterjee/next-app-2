export default function Loading() {
  return (
    <div
      aria-live="polite"
      role="status"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "200px",
        fontSize: "1.1rem",
      }}
    >
      <style>{`
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
      <div
        style={{
          width: "24px",
          height: "24px",
          border: "3px solid #d1d5db",
          borderTopColor: "#111827",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
          marginRight: "0.75rem",
        }}
      />
      Loading user details...
    </div>
  );
}
