"use client";

import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import { feedback } from "@/data/index";
import { PageHeader } from "@/components/design/PageHeader";
import { SearchInput } from "@/components/design/SearchInput";
import { FilterSelect } from "@/components/design/FilterSelect";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function FeedbackPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCompany, setFilterCompany] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [showOnlyUnreviewed, setShowOnlyUnreviewed] = useState(false);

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
          title="Student Feedback &amp; Experiences"
          description="Insights from placement drives — what students found difficult, what worked, and what to prepare for."
          action={
            <Link
              href="/subjects"
              className="inline-flex items-center gap-1.5 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              Browse subjects
            </Link>
          }
        />

        {/* About */}
        <Card className="p-4 mb-6 rounded-xl border-primary/20 bg-primary/5">
          <h3 className="text-sm font-medium mb-1">About Student Feedback</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Insights from placement drives: what students found difficult, which questions were asked, and what to prepare for. Helps prioritize weak spots and understand real interview expectations.
          </p>
        </Card>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          <SearchInput
            placeholder="Search feedback..."
            value={searchQuery}
            onChange={(v) => setSearchQuery(v)}
          />
          <FilterSelect
            label="Company"
            value={filterCompany}
            onChange={(v) => setFilterCompany(v)}
            options={[
              { value: "all", label: "All Companies" },
              ...companies.map((c) => ({ value: c, label: c })),
            ]}
          />
          <FilterSelect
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
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={showOnlyUnreviewed}
              onChange={(e) => setShowOnlyUnreviewed(e.target.checked)}
              className="rounded border-input text-primary focus:ring-ring"
            />
            Only unverreviewed
          </label>
        </div>

        {/* Feedback list */}
        <div className="space-y-3">
          {filteredFeedback.length === 0 ? (
            <div className="p-12 text-center text-muted-foreground">
              <p>No feedback matches your filters.</p>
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
    <Card className="p-4 card-hover">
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
      <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
    </Card>
  );
}