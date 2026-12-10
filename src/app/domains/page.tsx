"use client";

import Link from "next/link";
import { useState } from "react";
import { useProgress } from "@/hooks/use-progress";
import { domains } from "@/data/index";
import { PageHeader } from "@/components/design/PageHeader";
import { SearchInput } from "@/components/design/SearchInput";
import { cn } from "@/lib/utils";
import { BookOpen, ChevronRight, Layers3, SearchX, Sparkles } from "lucide-react";

interface DomainCardProps {
  domain: {
    id: string;
    name: string;
    shortName: string;
    color: string;
    description: string;
    topicIds: string[];
  };
  topicCount: number;
  completedCount: number;
}

export default function DomainsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const progress = useProgress();

  const filteredDomains = domains.filter((domain) => {
    const matchesSearch =
      domain.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      domain.shortName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <main className="flex-1 min-h-0">
      <div className="page-container">
        <PageHeader
          title="Explore domains"
          description={
            <>
              These domains cover the topics commonly asked by companies during campus placement drives. The topics have been compiled based on feedback and experiences shared by students.
            </>
          }
          action={
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-1.5 rounded-xl border border-input bg-background px-4 py-2.5 text-sm font-medium shadow-sm transition-colors hover:bg-accent"
            >
              Go to Roadmap
            </Link>
          }
        />

        <section className="relative mb-7 overflow-hidden rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/[0.08] via-card to-card p-5 sm:p-7">
          <div className="absolute -right-12 -top-20 h-56 w-56 rounded-full bg-primary/[0.06] blur-2xl" />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"><Sparkles className="h-3.5 w-3.5" /> Your learning library</span>
              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Not sure which domain to choose?</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Honestly, if you want to succeed in placements, start with the last domain and work your way through all {domains.length} domains. Complete them at your own pace!
              </p>
            </div>            <div className="flex shrink-0 items-center gap-3 rounded-xl border border-border/70 bg-background/80 px-4 py-3 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><Layers3 className="h-5 w-5" /></div>
              <div><p className="text-lg font-semibold leading-none">{domains.reduce((sum, domain) => sum + domain.topicIds.length, 0)}</p><p className="mt-1 text-xs text-muted-foreground">topics to explore</p></div>
            </div>
          </div>
        </section>

        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full max-w-md">
            <SearchInput
              placeholder="Search a domain..."
              value={searchQuery}
              onChange={setSearchQuery}
            />
          </div>
          <p className="text-xs font-medium text-muted-foreground">Showing <span className="text-foreground">{filteredDomains.length}</span> of {domains.length} domains</p>
        </div>

        {/* domain cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredDomains.map((domain) => {
            return (
              <DomainCard
                key={domain.id}
                domain={domain}
                topicCount={domain.topicIds.length}
                completedCount={domain.topicIds.filter((id) => progress.topicStatus[id] === "completed").length}
              />
            );
          })}
          {filteredDomains.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground"><SearchX className="h-5 w-5" /></div>
              <p className="font-semibold">No domains found</p><p className="mt-1 text-sm text-muted-foreground">Try another search term.</p>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}

function DomainCard({
  domain,
  topicCount,
  completedCount,
}: DomainCardProps) {
  const colorMap: Record<string, string> = {
    "bg-blue-500": "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    "bg-emerald-500": "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
    "bg-violet-500": "bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400",
    "bg-amber-500": "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
    "bg-rose-500": "bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400",
    "bg-sky-500": "bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400",
    "bg-pink-500": "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
  };

  return (
    <Link
      href={`/domains/${domain.id}`}
      className={cn(
        "group relative flex min-h-[242px] flex-col overflow-hidden rounded-2xl border border-border/80 bg-card p-5 shadow-sm card-hover",
      )}
    >
      <div className="absolute inset-x-0 top-0 h-1 opacity-80" style={{ backgroundColor: getDomainColor(domain.color) }} />
      <div className="flex items-start justify-between gap-3 w-full">
        <div className="flex items-center gap-3">
          <div
            className="h-12 w-12 rounded-2xl flex items-center justify-center font-bold text-xs shadow-sm ring-4 ring-background"
            style={{ backgroundColor: `${getDomainColor(domain.color)}18`, color: getDomainColor(domain.color) }}
          >
            {domain.shortName.slice(0, 4)}
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold leading-tight">{domain.name}</h3>
            <p className="mt-1 text-[11px] text-muted-foreground leading-none">
              {domain.shortName}
            </p>
          </div>
        </div>
        <span className={cn("inline-flex shrink-0 items-center gap-1 px-2.5 py-1.5 rounded-full text-[10px] font-semibold", colorMap[domain.color])}>
          <BookOpen className="h-3 w-3" /> {topicCount}
        </span>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground line-clamp-3">{domain.description}</p>
      <div className="mt-auto pt-5">
        <div className="mb-3 flex items-center justify-between text-xs"><span className="text-muted-foreground">Progress</span><span className="font-medium text-foreground">{completedCount} / {topicCount} topics</span></div>
        <div className="h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full transition-all" style={{ width: `${topicCount ? Math.round((completedCount / topicCount) * 100) : 0}%`, backgroundColor: getDomainColor(domain.color) }} /></div>
        <div className="mt-4 flex items-center justify-between text-xs font-semibold text-primary"><span>Explore Domain</span><span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 transition-all group-hover:translate-x-0.5 group-hover:bg-primary group-hover:text-white"><ChevronRight className="h-4 w-4" /></span></div>
      </div>
    </Link>
  );
}

function getDomainColor(color: string): string {
  const mapping: Record<string, string> = {
    "bg-blue-500": "#2563eb",
    "bg-emerald-500": "#059669",
    "bg-violet-500": "#7c3aed",
    "bg-amber-500": "#d97706",
    "bg-rose-500": "#e11d48",
    "bg-sky-500": "#0ea5e9",
    "bg-pink-500": "#ec4899",
  };
  return mapping[color] || "#6b7280";
}
