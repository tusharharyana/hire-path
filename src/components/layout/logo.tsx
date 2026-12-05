"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="HirePath – Home"
      className={cn("flex items-center gap-2 min-w-0", className)}
    >
      <Image
        src="/logo.png"
        alt="HirePath"
        width={240}
        height={160}
        className="flex-shrink-0 h-full w-auto object-contain"
        priority
      />
    </Link>
  );
}
