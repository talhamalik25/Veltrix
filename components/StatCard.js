"use client";

export default function StatCard({ icon, iconBg, label, value, trend, trendColor }) {
  return (
    <div className="bg-surface-container-lowest p-6 rounded-[2rem] editorial-shadow border border-slate-100/50 flex flex-col justify-between h-40">
      <div className="flex justify-between items-start">
        <span className={`p-3 rounded-2xl material-symbols-outlined ${iconBg}`}>
          {icon}
        </span>
        {trend && (
          <span className={`text-xs font-bold flex items-center gap-1 px-2 py-1 rounded-full ${trendColor}`}>
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">
          {label}
        </p>
        <p className="text-2xl font-extrabold text-slate-900 tracking-tight">{value}</p>
      </div>
    </div>
  );
}
