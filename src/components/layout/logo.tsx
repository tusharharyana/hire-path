"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 min-w-[160px]", className)}>
      <Image
        src="/logo.png"
        alt="HirePath"
        width={240}
        height={160}
        className="flex-shrink-0 h-20 w-auto object-contain"
        priority
      />
    </div>
  );
}
