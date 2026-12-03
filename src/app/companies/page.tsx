"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Building2, ExternalLink } from "lucide-react";
import { companies } from "@/data/index";

export default function CompaniesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterSubject, setFilterSubject] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");

  // Filter companies
  const filteredCompanies = companies.filter((company) => {
    const matchesSearch =
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSubject =
      filterSubject === "all" || company.askedInSubjects.includes(filterSubject);

    const matchesType =
      filterType === "all" ||
      (filterType === "experience" && company.feedbackType === "experience") ||
      (filterType === "struggle" && company.feedbackType === "struggle");

    return matchesSearch && matchesSubject && matchesType;
  });

  const subjects = [
    { id: "dsa", label: "DSA" },
    { id: "dbms", label: "DBMS" },
    { id: "sd", label: "System Design" },
    { id: "fs", label: "Full Stack" },
    { id: "oscn", label: "OS & CN" },
    { id: "cloud", label: "Cloud & DevOps" },
    { id: "ai", label: "AI / ML" },
  ];

  return (
    <main className="p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center">
            <Building2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Companies</h1>
            <p className="text-muted-foreground text-sm">
              Placement companies and their asked topics from the HirePath syllabus
            </p>
          </div>
        </div>

        {/* About */}
        <div className="mb-6 p-4 rounded-lg border border-border bg-muted/50">
          <h3 className="text-sm font-medium mb-2">About Company Data</h3>
          <p className="text-xs text-muted-foreground">
            Company information extracted from the HirePath syllabus PDF. Each company shows what topics they asked, which subjects they covered, and any student feedback about the experience. This helps target preparation to specific companies.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="text"
              placeholder="Search companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-4 py-2 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <SelectFilter
            label="Subject"
            value={filterSubject}
            onChange={setFilterSubject}
            options={[
              { value: "all", label: "All Subjects" },
              ...subjects.map((s) => ({ value: s.id, label: s.label })),
            ]}
          />

          <SelectFilter
            label="Type"
            value={filterType}
            onChange={setFilterType}
            options={[
              { value: "all", label: "All" },
              { value: "experience", label: "Experience" },
              { value: "struggle", label: "Struggle" },
            ]}
          />
        </div>

        {/* Results count */}
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">
            {filteredCompanies.length} company(ies) found
          </p>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCompanies.length === 0 ? (
            <div className="col-span-3 p-8 text-center text-muted-foreground">
              <p>No companies match your filters.</p>
            </div>
          ) : (
            filteredCompanies.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))
          )}
        </div>
      </div>
    </main>
  );
}

/* ----- Components ----- */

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

function CompanyCard({
  company,
}: {
  company: {
    id: string;
    name: string;
    description: string;
    askedInSubjects: string[];
    askedTopics: string[];
    feedbackType: string;
    struggle?: string;
  };
}) {
  return (
    <Link href={`/companies/${company.id}`} className="block">
      <div className="p-4 rounded-lg border border-border bg-card hover:border-primary transition-all">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Building2 className="h-5 w-5 text-primary" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-medium text-sm">{company.name}</h3>
            <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{company.description}</p>

            <div className="flex items-center gap-2 mt-2 flex-wrap">
              {company.feedbackType === "struggle" && (
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-destructive/10 text-destructive">
                  Struggle
                </span>
              )}
              {company.feedbackType === "experience" && (
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-primary/10 text-primary">
                  Experience
                </span>
              )}
            </div>

            {company.askedTopics.length > 0 && (
              <div className="mt-2">
                <p className="text-xs font-medium text-muted-foreground mb-1">Asked:</p>
                <div className="flex flex-wrap gap-1">
                  {company.askedTopics.slice(0, 4).map((topic, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-1.5 py-0.5 rounded text-xs bg-muted text-muted-foreground"
                    >
                      {topic}
                    </span>
                  ))}
                  {company.askedTopics.length > 4 && (
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs bg-muted text-muted-foreground">
                      +{company.askedTopics.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            )}

            {company.struggle && (
              <div className="mt-2 p-2 rounded bg-destructive/5">
                <p className="text-xs text-destructive">
                  <strong>Struggled:</strong> {company.struggle}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}