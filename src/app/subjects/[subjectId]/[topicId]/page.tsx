"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpen, ExternalLink, CheckCircle2, ChevronRight } from "lucide-react";
import { topics, getTopicResources, subjectById } from "@/data/index";
import { PageHeader, BreadcrumbItem, BreadcrumbSeparator } from "@/components/design/PageHeader";
import { DifficultyBadge } from "@/components/design/badges";
import { Card } from "@/components/ui/card";

export default function TopicPage() {
  const pathname = usePathname();

  // Extract subject and topic from pathname: /subjects/[subjectId]/[topicId]
  const parts = pathname.split("/").filter(Boolean);
  const subjectId = parts[parts.length - 2] || "";
  const topicId = parts[parts.length - 1] || "";

  const subject = subjectById[subjectId];
  const topic = topics.find((t) => t.id === topicId);

  if (!subject || !topic) {
    return (
      <div className="page-container">
        <PageHeader title="Topic not found" description="This topic could not be found." action={<Link href="/subjects" className="text-primary underline">← Back to Subjects</Link>} />
      </div>
    );
  }

  const topicResources = getTopicResources(topicId).filter((r) => Boolean(r));

  return (
    <div className="page-container">
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <BreadcrumbItem href="/">Home</BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem href="/subjects">Subjects</BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem href={`/subjects/${subjectId}`}>{subject.shortName}</BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem isActive>{topic.name}</BreadcrumbItem>
      </nav>

      {/* Header */}
      <div className="flex items-start gap-4 mb-6">
        <div className="flex-shrink-0 h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
          <BookOpen className="h-7 w-7" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <span className="text-xs font-medium text-primary">{subject.shortName}</span>
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">{topic.name}</h1>
          <p className="text-muted-foreground text-sm mt-1">{topic.description}</p>
          <div className="mt-2 flex items-center gap-2">
            <DifficultyBadge difficulty={topic.difficulty || "Medium"} />
          </div>
        </div>
      </div>

      {/* Quick links to resources */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {/* Description card */}
        <Card className="p-5">
          <h2 className="text-sm font-semibold mb-2">About this topic</h2>
          <p className="text-sm text-muted-foreground">{topic.description}</p>
        </Card>

        {/* Concepts card */}
        <Card className="p-5">
          <h2 className="text-sm font-semibold mb-3">Key Concepts</h2>
          <ul className="space-y-2">
            {topic.concepts.map((c, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Examples card */}
        {topic.examples && topic.examples.length > 0 && (
          <Card className="p-5">
            <h2 className="text-sm font-semibold mb-3">Practice Examples</h2>
            <ul className="space-y-2">
              {topic.examples.map((ex, i) => (
                <li key={i} className="p-2 rounded-lg bg-muted">
                  <code className="text-xs text-muted-foreground">{ex}</code>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Resources card */}
        <Card className="p-5">
          <h2 className="text-sm font-semibold mb-3">Learning Resources</h2>
          {topicResources.length > 0 ? (
            <div className="space-y-2">
              {topicResources.map((r) => (
                <a
                  key={r.id}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-2 rounded-lg bg-muted hover:bg-primary/5 transition-colors"
                >
                  <div className="flex items-start gap-2">
                    <ExternalLink className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{r.title}</div>
                      <div className="text-xs text-muted-foreground">{r.website}</div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No learning resources available yet.</p>
          )}
        </Card>
      </div>

      {/* Back to subject */}
      <div className="mt-8">
        <Link
          href={`/subjects/${subject.id}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to {subject.shortName}
        </Link>
      </div>
    </div>
  );
}