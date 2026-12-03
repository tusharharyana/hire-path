"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { subjects, subjectById, topics, getTopicResources } from "@/data/index";
import type { Topic } from "@/types";
import { PageHeader, BreadcrumbItem, BreadcrumbSeparator } from "@/components/design/PageHeader";
import { DifficultyBadge } from "@/components/design/badges";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { BookOpen, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";

export default function SubjectDetailPage() {
  const params = useParams<{ subjectId: string }>();
  const subjectId = params?.subjectId ?? "";
  const subject = subjectById[subjectId];

  if (!subject) {
    return (
      <div className="page-container">
        <PageHeader title="Not found" description="Subject not found." action={<Link href="/subjects" className="text-primary underline">← Back to Subjects</Link>} />
      </div>
    );
  }

  const subjectTopics = subject.topicIds
    .map((id) => topics.find((t) => t.id === id))
    .filter((t): t is Topic => Boolean(t));

  return (
    <main className="flex-1 min-h-0">
      <div className="page-container">
        {/* Breadcrumb */}
        <nav className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground" aria-label="Breadcrumb">
          <BreadcrumbItem href="/">Home</BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem href="/subjects">Subjects</BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem isActive>{subject.name}</BreadcrumbItem>
        </nav>

        <PageHeader
          title={subject.name}
          description={subject.description}
        />

        {/* Topics grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjectTopics.length === 0 ? (
            <div className="col-span-3 p-12 text-center text-muted-foreground">
              <p>No topics found for this subject.</p>
            </div>
          ) : (
            subjectTopics.map((topic) => {
              const topicResources = getTopicResources(topic.id).filter(
                (r): r is NonNullable<typeof r> => Boolean(r)
              );
              return (
                <TopicCard
                  key={topic.id}
                  topic={topic}
                  subjectId={subject.id}
                  resourceCount={topicResources.length}
                />
              );
            })
          )}
        </div>

        {/* Back link */}
        <div className="mt-8">
          <Link
            href="/subjects"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline transition-colors"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Back to Subjects
          </Link>
        </div>
      </div>
    </main>
  );
}

function TopicCard({
  topic,
  subjectId,
  resourceCount,
}: {
  topic: Topic;
  subjectId: string;
  resourceCount: number;
}) {
  return (
    <Card className="p-5 card-hover">
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold leading-snug">{topic.name}</h3>
        <DifficultyBadge difficulty={topic.difficulty || "Medium"} />
      </div>
      <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{topic.description}</p>
      <div className="flex items-center justify-between gap-2 mt-auto pt-3">
        <div className="flex items-center gap-3 text-[10px] font-medium text-muted-foreground">
          <span className="flex items-center gap-1">
            <BookOpen className="h-3 w-3" aria-hidden="true" />
            {topic.concepts.length} concepts
          </span>
          {resourceCount > 0 && (
            <span className="flex items-center gap-1">
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
              {resourceCount} resources
            </span>
          )}
        </div>
        <Link
          href={`/subjects/${subjectId}/${topic.id}`}
          className="inline-flex items-center gap-1 text-xs font-medium text-primary underline-offset-4 hover:underline transition-colors"
        >
          View topic <ChevronRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}