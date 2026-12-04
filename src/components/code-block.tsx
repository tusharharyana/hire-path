"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="mb-0 overflow-hidden rounded-2xl border border-border/70 bg-[#0c1220] shadow-sm">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-3">
        <span className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-slate-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          {language.toUpperCase()}
        </span>
        <button
          onClick={handleCopy}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium transition-colors",
            copied
              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
              : "border border-white/10 bg-white/[0.06] text-slate-300 hover:bg-white/10 hover:text-white"
          )}
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto px-5 py-5 text-[13px] leading-6 text-slate-200 md:px-6">
        <code className="font-mono">{code}</code>
      </pre>
    </div>
  );
}
