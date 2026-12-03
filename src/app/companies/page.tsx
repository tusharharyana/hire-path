"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, ChevronRight, ExternalLink } from "lucide-react";
import { companies } from "@/data/index";
import { PageHeader } from "@/components/design/PageHeader";
import { SearchInput } from "@/components/design/SearchInput";
import { FilterSelect } from "@/components/design/FilterSelect";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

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
    { value: "all", label: "All Subjects" },
    { value: "dsa", label: "DSA" },
    { value: "dbms", label: "DBMS" },
    { value: "sd", label: "System Design" },
    { value: "fs", label: "Full Stack" },
    { value: "oscn", label: "OS & CN" },
    { value: "cloud", label: "Cloud & DevOps" },
    { value: "ai", label: "AI / ML" },
  ];

  return (
    <main className="flex-1 min-h-0">
      <div className="page-container">
        <PageHeader
          title="Companies"
          description="Placement companies and their asked topics from the HirePath syllabus."
          action={
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-1.5 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              Roadmap
            </Link>
          }
        />

        {/* About */}
        <Card className="p-4 mb-6 rounded-xl border-primary/20 bg-primary/5">
          <h3 className="text-sm font-medium mb-1">About Company Data</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Company information extracted from the HirePath syllabus PDF. Each company shows what topics they asked, which subjects they covered, and any student feedback about the experience. This helps target preparation to specific companies.
          </p>
        </Card>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          <SearchInput
            placeholder="Search companies..."
            value={searchQuery}
            onChange={(v) => setSearchQuery(v)}
          />
          <FilterSelect
            label="Subject"
            value={filterSubject}
            onChange={(v) => setFilterSubject(v)}
            options={subjects}
          />
          <FilterSelect
            label="Type"
            value={filterType}
            onChange={(v) => setFilterType(v)}
            options={[
              { value: "all", label: "All" },
              { value: "experience", label: "Experience" },
              { value: "struggle", label: "Struggle" },
            ]}
          />
        </div>

        {/* Results count */}
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">{filteredCompanies.length} company(ies) found</p>
        </div>

        {/* Companies grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCompanies.length === 0 ? (
            <div className="col-span-3 p-12 text-center text-muted-foreground">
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
    <Card className="p-5 border-hover">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-12 h-10 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
          <ExternalLink className="h-5 w-5 text-primary" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-medium text-sm">{company.name}</h3>
          <p className="text-xs text-muted-foreground line-clamp-2">{company.description}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        {company.feedbackType === "struggle" && (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-destructive/10 text-destructive">
            Struggle
          </span>
        )}
        {company.feedbackType === "experience" && (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-primary/10 text-primary">
            Experience
          </span>
        )}
      </div>

      {company.askedTopics.length > 0 && (
        <div className="mb-3">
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
        <div className="p-3 rounded bg-destructive/5 border border-destructive/10">
          <p className="text-xs text-destructive">
            <strong>Struggled:</strong> {company.struggle}
          </p>
        </div>
      )}

      <Link
        href={`/companies/${company.id}`}
        className="inline-flex items-center gap-2 text-xs text-primary underline-offset-4 hover:underline transition-colors"
      >
        View company profile <ChevronRight className="h-3 w-3" aria-hidden="true" />
      </Link>
    </Card>
  );
}