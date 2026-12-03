"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Building2, ExternalLink, BookOpen } from "lucide-react";
import { companies, companyById, getCompaniesForSubject } from "@/data/index";
import { topics, getTopicResources } from "@/data/index";
import type { Topic } from "@/types";
import { PageHeader, BreadcrumbItem, BreadcrumbSeparator } from "@/components/design/PageHeader";
import { DifficultyBadge } from "@/components/design/badges";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function CompanyDetailPage() {
  const pathname = usePathname();
  const parts = pathname.split("/").filter(Boolean);
  const companyId = parts[parts.length - 1] || "";

  const company = companyById[companyId];

  if (!company) {
    return (
      <div className="page-container">
        <PageHeader title="Not found" description="Company not found." action={<Link href="/companies" className="text-primary underline">← Back to Companies</Link>} />
      </div>
    );
  }

  // Get topics related to this company
  const companyTopics = topics.filter((topic) =>
    company.askedTopics.some((ct) => topic.name.toLowerCase().includes(ct.toLowerCase()))
  );

  const companyResources = companyTopics.flatMap((topic) =>
    getTopicResources(topic.id).filter((r): r is NonNullable<typeof r> => Boolean(r))
  );

  return (
    <div className="page-container">
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <BreadcrumbItem href="/">Home</BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem href="/companies">Companies</BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem isActive>{company.name}</BreadcrumbItem>
      </nav>

      {/* Header */}
      <div className="flex items-start gap-4 mb-6">
        <div className="flex-shrink-0 h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
          <Building2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">{company.name}</h1>
          <p className="text-muted-foreground text-sm mt-1">{company.description}</p>
          <div className="mt-2 flex items-center gap-2">
            {company.feedbackType === "struggle" && (
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-destructive/10 text-destructive">
                Students struggled
              </span>
            )}
            {company.feedbackType === "experience" && (
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-primary/10 text-primary">
                Experience shared
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Asked Topics */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-4">Topics Asked</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {company.askedTopics.map((topic, i) => (
            <span
              key={i}
              className="p-2 rounded bg-muted text-sm text-muted-foreground flex items-center justify-between"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

      {/* Related Topics with resources */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-4">Related Topics &amp; Resources</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {companyTopics.map((topic) => {
            const topicResources = getTopicResources(topic.id).filter((r): r is NonNullable<typeof r> => Boolean(r));
            return (
              <Card key={topic.id} className="p-4 card-hover">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold">{topic.name}</h3>
                  <DifficultyBadge difficulty={topic.difficulty || "Medium"} />
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{topic.description}</p>
                <div className="flex items-center gap-3 text-[10px] font-medium text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <BookOpen className="h-3 w-3" aria-hidden="true" />
                    {topic.concepts.length} concepts
                  </span>
                  <span className="flex items-center gap-1">
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    {topicResources.length} resources
                  </span>
                </div>
              </Card>
            );
          })}
          {companyTopics.length === 0 && (
            <div className="col-span-2 p-12 text-center text-muted-foreground">
              <p>No related topics found for this company.</p>
            </div>
          )}
        </div>
      </div>

      {/* Learning Resources */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-3">Learning Resources</h2>
        {companyResources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {companyResources.map((r) => (
              <a
                key={r.id}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded bg-muted hover:border-primary transition-colors block"
              >
                <div className="flex items-start gap-2">
                  <ExternalLink className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-medium truncate">{r.title}</div>
                    <div className="text-xs text-muted-foreground">{r.website}</div>
                    <div className="text-xs text-muted-foreground line-clamp-1">{r.description}</div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No learning resources available yet.</p>
        )}
      </div>

      {/* Company Feedback */}
      {company.struggle && (
        <div className="mb-6 p-4 rounded bg-destructive/5 border border-destructive/10">
          <h2 className="text-lg font-semibold mb-3">Student Feedback</h2>
          <p className="text-sm text-destructive/80">{company.struggle}</p>
        </div>
      )}

      {/* Back button */}
      <div className="mt-8">
        <Link
          href="/companies"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Companies
        </Link>
      </div>
    </div>
  );
}

