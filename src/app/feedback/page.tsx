"use client";

import { useState } from "react";
import { Search, LayoutDashboard, Heart, Menu, Trash } from "lucide-react";
import { feedback } from "@/data/index";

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

  return (
    <main className="p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center">
            <Heart className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Student Feedback &amp; Experiences</h1>
            <p className="text-muted-foreground text-sm">Insights from placement drives</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          <input
            type="text"
            placeholder="Search feedback..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-4 pr-10 py-2 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary w-64"
          />
          <select
            value={filterCompany}
            onChange={(e) => setFilterCompany(e.target.value)}
            className="py-2 px-3 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Companies</option>
            {companies.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="py-2 px-3 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Categories</option>
            <option value="experience">Experience</option>
            <option value="struggle">Struggled</option>
            <option value="request">Requested</option>
            <option value="tip">Tip</option>
          </select>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={showOnlyUnreviewed}
              onChange={(e) => setShowOnlyUnreviewed(e.target.checked)}
              className="rounded border-border text-primary focus:ring-primary"
            />
            Only unverreviewed
          </label>
        </div>

        {/* Feedback Items */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-border">
            <thead>
              <tr className="bg-muted border-b border-border">
                <th className="p-3 text-left text-xs font-medium text-muted-foreground">Company</th>
                <th className="p-3 text-left text-xs font-medium text-muted-foreground">Feedback</th>
                <th className="p-3 text-left text-xs font-medium text-muted-foreground">Category</th>
                <th className="p-3 text-left text-xs font-medium text-muted-foreground w-24"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredFeedback.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-muted-foreground">
                    No feedback matches your filters.
                  </td>
                </tr>
              ) : (
                filteredFeedback.map((item) => (
                  <FeedbackRow key={item.id} item={item} />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}

/* ----- Components ----- */

function FeedbackRow({ item }: { item: { id: string; company?: string; text: string; category: string } }) {
  const categoryStyles: Record<string, string> = {
    experience: "bg-primary/5 text-primary",
    struggle: "bg-destructive/5 text-destructive",
    request: "bg-accent/5 text-accent",
    tip: "bg-success/5 text-success",
  };

  return (
    <tr className="hover:bg-muted/50 transition-colors">
      <td className="p-3 font-medium">{item.company || "Anonymous"}</td>
      <td className="p-3 line-clamp-2">{item.text}</td>
      <td className="p-3">
        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${categoryStyles[item.category] || categoryStyles.experience}`}>
          {item.category}
        </span>
      </td>
      <td className="p-3 text-right">
        <button
          className="text-xs text-primary underline hover:text-primary/80"
          aria-label="Edit feedback"
        >
          Edit
        </button>
        <button
          className="text-xs text-destructive underline hover:text-destructive/80 ml-2"
          aria-label="Delete feedback"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

function SelectFilter({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="py-2 px-3 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  );
}