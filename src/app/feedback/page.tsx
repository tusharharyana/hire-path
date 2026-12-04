"use client";

import Link from "next/link";
import { useState } from "react";
import { MessageSquareQuote, SearchX, Sparkles } from "lucide-react";
import { feedback } from "@/data/index";
import { PageHeader } from "@/components/design/PageHeader";
import { SearchInput } from "@/components/design/SearchInput";
import { FilterSelect } from "@/components/design/FilterSelect";
import { Card } from "@/components/ui/card";

export default function FeedbackPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCompany, setFilterCompany] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");

  // Filter feedback
  const filteredFeedback = feedback.filter((item) => {
    const matchesSearch =
      item.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.company && item.company.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCompany =
      filterCompany === "all" || item.company === filterCompany;

    const matchesCategory =
      filterCategory === "all" || item.category === filterCategory;

    return matchesSearch && matchesCompany && matchesCategory;
  });

  // Set of companies
  const companies = [
    "All companies",
    ...feedback
      .map((f) => f.company)
      .filter((c): c is string => typeof c === "string" && c !== undefined),
  ];

  const categoryLabels: Record<string, string> = {
    experience: "Experience",
    struggle: "Struggled",
    request: "Requested",
    tip: "Tip",
  };

  return (
    <main className="flex-1 min-h-0">
      <div className="page-container">
        <PageHeader
          title="Student feedback & experiences"
          description="Insights from placement drives — what students found difficult, what worked, and what to prepare for."
          action={
            <Link
              href="/subjects"
              className="inline-flex items-center gap-1.5 rounded-xl border border-input bg-background px-4 py-2.5 text-sm font-medium shadow-sm transition-colors hover:bg-accent"
            >
              Browse subjects
            </Link>
          }
        />

        {/* About */}
        <section className="relative mb-6 overflow-hidden rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/[0.08] via-card to-card p-5 sm:p-7"><div className="absolute -right-12 -top-16 h-52 w-52 rounded-full bg-primary/[0.07] blur-2xl" /><div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"><Sparkles className="h-3.5 w-3.5" /> Real placement experiences</span><h2 className="text-xl font-semibold tracking-tight">Learn from what happened in the room</h2><p className="mt-1 max-w-xl text-sm text-muted-foreground">Practical notes on interview questions, tough moments, and preparation tips from placement drives.</p></div><div className="flex items-center gap-3 rounded-xl border border-border/70 bg-background/80 px-4 py-3 shadow-sm"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><MessageSquareQuote className="h-5 w-5" /></div><div><p className="text-lg font-semibold leading-none">{feedback.length}</p><p className="mt-1 text-xs text-muted-foreground">student insights</p></div></div></div></section>

        {/* Filters */}
        <div className="mb-5 rounded-2xl border border-border/70 bg-card p-3 shadow-sm sm:p-4"><div className="flex flex-wrap gap-2">
          <div className="w-full sm:min-w-[220px] sm:flex-[2]"><SearchInput
            placeholder="Search feedback..."
            value={searchQuery}
            onChange={(v) => setSearchQuery(v)}
          /></div>
          <FilterSelect className="sm:max-w-[240px]"
            label="Company"
            value={filterCompany}
            onChange={(v) => setFilterCompany(v)}
            options={[
              { value: "all", label: "All Companies" },
              ...companies.map((c) => ({ value: c, label: c })),
            ]}
          />
          <FilterSelect className="sm:max-w-[210px]"
            label="Category"
            value={filterCategory}
            onChange={(v) => setFilterCategory(v)}
            options={[
              { value: "all", label: "All Categories" },
              { value: "experience", label: "Experience" },
              { value: "struggle", label: "Struggled" },
              { value: "request", label: "Requested" },
              { value: "tip", label: "Tip" },
            ]}
          />
        </div>
        </div>

        {/* Feedback list */}
        <div className="mb-4 text-sm text-muted-foreground">Showing <span className="font-semibold text-foreground">{filteredFeedback.length}</span> of {feedback.length} insights</div>
        <div className="space-y-3">
          {filteredFeedback.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground"><SearchX className="h-5 w-5" /></div><p className="font-semibold">No feedback found</p><p className="mt-1 text-sm text-muted-foreground">Try adjusting your search or filters.</p>
            </div>
          ) : (
            filteredFeedback.map((item) => (
              <FeedbackCard key={item.id} item={item} categoryLabels={categoryLabels} />
            ))
          )}
        </div>
      </div>
    </main>
  );
}

function FeedbackCard({
  item,
  categoryLabels,
}: {
  item: { id: string; company?: string; text: string; category: string };
  categoryLabels: Record<string, string>;
}) {
  const categoryStyles: Record<string, string> = {
    experience: "bg-primary/10 text-primary",
    struggle: "bg-destructive/10 text-destructive",
    request: "bg-accent/10 text-accent-foreground",
    tip: "bg-success/10 text-success",
  };

  return (
    <Card className="rounded-2xl border-border/80 p-5 shadow-sm card-hover">
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-muted text-muted-foreground">
            {item.company || "Anonymous"}
          </span>
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${categoryStyles[item.category] ?? categoryStyles.experience}`}>
            {categoryLabels[item.category] ?? item.category}
          </span>
        </div>
      </div>
      <p className="text-sm leading-relaxed text-foreground/80">{item.text}</p>
    </Card>
  );
}
