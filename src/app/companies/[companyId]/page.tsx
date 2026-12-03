"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Building2, ExternalLink, CheckCircle2 } from "lucide-react";
import { companies, companyById, getCompaniesForSubject } from "@/data/index";
import { topics, getTopicResources } from "@/data/index";
import type { Topic } from "@/types";

export default function CompanyDetailPage() {
  const pathname = usePathname();
  // Read companyId from pathname
  const parts = pathname.split("/").filter(Boolean);
  const companyId = parts[parts.length - 1] || "";

  const company = companyById[companyId];

  if (!company) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">Company not found.</p>
      </div>
    );
  }

  // Get topics related to this company
  const companyTopics = topics.filter((topic) =>
    company.askedTopics.some((ct) => topic.name.toLowerCase().includes(ct.toLowerCase()))
  );

  // Get questions related to topics asked by this company
  const companyQuestions = companyTopics.map((topic) => topic);

  const companyResources = companyTopics.flatMap((topic) =>
    getTopicResources(topic.id).filter((r): r is NonNullable<typeof r> => Boolean(r))
  );

  return (
    <div className="p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb + header */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/companies" className="hover:text-primary transition-colors">
            Companies
          </Link>
          <span> / </span>
          <span className="text-primary">{company.name}</span>
        </nav>

        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Building2 className="h-6 w-6 text-primary" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{company.name}</h1>
              <p className="text-muted-foreground text-sm mt-1">{company.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4 md:mt-0">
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

        {/* Asked Topics */}
        <div className="mb-6">
          <h2 className="text-lg font-medium mb-4">Topics Asked</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {company.askedTopics.map((topic, i) => (
              <div
                key={i}
                className="p-2 rounded bg-muted text-sm text-muted-foreground flex items-center justify-between"
              >
                <span>{topic}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Company-specific Questions */}
        <div className="mb-6">
          <h2 className="text-lg font-medium mb-4">Practice Questions</h2>
          {companyQuestions.length === 0 ? (
            <p className="text-muted-foreground">
              No company-specific questions available yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {companyQuestions.map((topic) => (
                <div
                  key={topic.id}
                  className="p-3 rounded bg-muted hover:bg-primary/5 transition-colors"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-3 w-3 text-primary flex-shrink-0" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-medium text-primary mb-1">
                        {topic.name}
                      </div>
                      <p className="text-xs line-clamp-3">{topic.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Learning Resources */}
        <div className="mb-6">
          <h2 className="text-lg font-medium mb-3">Learning Resources</h2>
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
                    <ExternalLink className="h-3 w-3 text-primary flex-shrink-0" aria-hidden="true" />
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
            <p className="text-sm text-muted-foreground">
              No learning resources available yet.
            </p>
          )}
        </div>

        {/* Company Feedback */}
        {company.struggle && (
          <div className="mb-6 p-4 rounded bg-destructive/5 border border-destructive/10">
            <h2 className="text-lg font-medium mb-3">Student Feedback</h2>
            <p className="text-sm text-destructive/80">{company.struggle}</p>
          </div>
        )}

        {/* Related Topics */}
        <div className="mb-6">
          <h2 className="text-lg font-medium mb-3">Related Topics</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {company.askedTopics.map((topic, i) => (
              <div
                key={i}
                className="p-2 rounded bg-muted text-sm text-muted-foreground flex items-center justify-between"
              >
                <span>{topic}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Back button */}
        <div className="mt-8">
          <Link
            href="/companies"
            className="inline-flex items-center gap-2 text-sm text-primary underline hover:text-primary/80"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Companies
          </Link>
        </div>
      </div>
    </div>
  );
}