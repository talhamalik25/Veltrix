export default function StatusBadge({ status }) {
  const styles = {
    Delivered: "bg-green-100 text-green-800",
    Completed: "bg-secondary/10 text-secondary",
    "In Transit": "bg-blue-100 text-blue-800",
    Pending: "bg-blue-50 text-blue-600",
    Processing: "bg-amber-50 text-amber-600",
    Active: "text-slate-600",
    Offline: "text-slate-400",
    Suspended: "text-error",
    Published: "text-slate-700",
    Draft: "text-slate-400",
  };

  const dotStyles = {
    Active: "bg-secondary",
    Offline: "bg-slate-300",
    Suspended: "bg-error",
    Published: "bg-secondary",
    Draft: "bg-slate-400",
  };

  // Dot-style statuses
  if (dotStyles[status]) {
    return (
      <div className={`flex items-center gap-2 text-xs font-medium ${styles[status]}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${dotStyles[status]}`}></span>
        {status}
      </div>
    );
  }

  // Pill-style statuses
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-[0.7rem] font-bold uppercase tracking-wider ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      {status}
    </span>
  );
}
