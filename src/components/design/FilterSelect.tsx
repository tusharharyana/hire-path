"use client";

import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterSelectProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  disabled?: boolean;
  className?: string;
}

export function FilterSelect({ label, value, onChange, options, disabled, className }: FilterSelectProps) {
  return (
    <div className={cn("relative flex min-w-0 w-full sm:w-auto sm:min-w-[170px] sm:flex-1", className)}>
      {label && (
        <span className="absolute -inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-xs text-muted-foreground">
          {label}
        </span>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={cn(
          "h-10 w-full min-w-0 appearance-none rounded-lg border border-input bg-background pl-[5.25rem] pr-9 text-sm",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          "disabled:cursor-not-allowed disabled:opacity-50",
        )}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" aria-hidden="true" />
    </div>
  );
}

export interface OptionProps {
  value: string;
  label: string;
}

export const optionProps = (o: OptionProps) => o;
