"use client";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  change?: string;
  delay?: number;
}

export function StatCard({ label, value, icon, change }: StatCardProps) {
  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
          {label}
        </span>
        <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
          <div className="text-orange-500 w-5 h-5 flex items-center justify-center">{icon}</div>
        </div>
      </div>
      <div className="flex items-end gap-3">
        <span className="text-3xl font-extrabold text-slate-900 tracking-tight">{value}</span>
        {change && (
          <span className="text-sm font-bold text-green-600 mb-1.5 flex items-center bg-green-50 px-2 py-0.5 rounded-full border border-green-100">
            {change}
          </span>
        )}
      </div>
    </div>
  );
}
