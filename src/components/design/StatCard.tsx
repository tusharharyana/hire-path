import { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  icon?: ReactNode;
  className?: string;
  accent?: boolean;
}

export function StatCard({ label, value, hint, icon, className, accent = false }: StatCardProps) {
  return (
    <div className={`rounded-xl border bg-card p-5 card-hover ${className ?? ""}`}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm text-muted-foreground">{label}</p>
        {icon && <div className="text-primary flex-shrink-0">{icon}</div>}
      </div>
      <p className={`mt-2 text-3xl font-semibold tracking-tight ${accent ? "text-primary" : ""}`}>{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}