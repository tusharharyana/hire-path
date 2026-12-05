"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, ExternalLink, Building2, SearchX, Sparkles } from "lucide-react";
import { companies } from "@/data/index";
import { PageHeader } from "@/components/design/PageHeader";
import { SearchInput } from "@/components/design/SearchInput";
import { FilterSelect } from "@/components/design/FilterSelect";
import { Card } from "@/components/ui/card";

export default function CompaniesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDomain, setFilterDomain] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");

  // Filter companies
  const filteredCompanies = companies.filter((company) => {
    const matchesSearch =
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDomain =
      filterDomain === "all" || company.askedInDomains.includes(filterDomain);

    const matchesType =
      filterType === "all" ||
      (filterType === "experience" && company.feedbackType === "experience") ||
      (filterType === "struggle" && company.feedbackType === "struggle");

    return matchesSearch && matchesDomain && matchesType;
  });

  const domains = [
    { value: "all", label: "All Domains" },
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
          title="Company insights"
          description="These are the companies that have been shared by students based on their experiences during campus placement drives. Explore the patterns, recurring topics, and feedback shared by students."
          action={
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-1.5 rounded-xl border border-input bg-background px-4 py-2.5 text-sm font-medium shadow-sm transition-colors hover:bg-accent"
            >
              Roadmap
            </Link>
          }
        />

        {/* About */}
        <section className="relative mb-6 overflow-hidden rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/[0.08] via-card to-card p-5 sm:p-7"><div className="absolute -right-12 -top-16 h-52 w-52 rounded-full bg-primary/[0.07] blur-2xl" /><div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"><Sparkles className="h-3.5 w-3.5" /> Placement intelligence</span><h2 className="text-xl font-semibold tracking-tight">What's the best way to prepare?</h2><p className="mt-1 max-w-xl text-sm text-muted-foreground">Use AI tools to understand concepts, create your own notes, and practice regularly. Active learning can be more effective than just watching videos.</p></div><div className="flex items-center gap-3 rounded-xl border border-border/70 bg-background/80 px-4 py-3 shadow-sm"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><Building2 className="h-5 w-5" /></div><div><p className="text-lg font-semibold leading-none">{companies.length}</p><p className="mt-1 text-xs text-muted-foreground">company profiles</p></div></div></div></section>

        {/* Filters */}
        <div className="mb-5 rounded-2xl border border-border/70 bg-card p-3 shadow-sm sm:p-4"><div className="flex flex-wrap gap-2">
          <div className="w-full sm:min-w-[220px] sm:flex-[2]"><SearchInput
            placeholder="Search companies..."
            value={searchQuery}
            onChange={(v) => setSearchQuery(v)}
          /></div>
          <FilterSelect className="sm:max-w-[220px]"
            label="Domain"
            value={filterDomain}
            onChange={(v) => setFilterDomain(v)}
            options={domains}
          />
          <FilterSelect className="sm:max-w-[190px]"
            label="Type"
            value={filterType}
            onChange={(v) => setFilterType(v)}
            options={[
              { value: "all", label: "All" },
              { value: "experience", label: "Experience" },
              { value: "struggle", label: "Struggle" },
            ]}
          />
        </div></div>

        {/* Results count */}
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">Showing <span className="font-semibold text-foreground">{filteredCompanies.length}</span> of {companies.length} companies</p>
        </div>

        {/* Companies grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCompanies.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground"><SearchX className="h-5 w-5" /></div><p className="font-semibold">No companies found</p><p className="mt-1 text-sm text-muted-foreground">Try adjusting your search or filters.</p>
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
    askedInDomains: string[];
    askedTopics: string[];
    feedbackType: string;
    struggle?: string;
  };
}) {
  return (
    <Card className="flex min-h-[260px] flex-col rounded-2xl border-border/80 p-5 shadow-sm card-hover">
      <div className="flex items-start gap-3 mb-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 flex-shrink-0">
          <ExternalLink className="h-5 w-5 text-primary" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-sm">{company.name}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">{company.description}</p>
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
        className="mt-auto inline-flex items-center gap-2 pt-4 text-xs font-semibold text-primary underline-offset-4 hover:underline transition-colors"
      >
        View company profile <ChevronRight className="h-3 w-3" aria-hidden="true" />
      </Link>
    </Card>
  );
}
