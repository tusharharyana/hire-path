"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { subjectById, topics, getTopicResources } from "@/data/index";
import type { Topic } from "@/types";
import { useProgress } from "@/hooks/use-progress";
import { PageHeader, BreadcrumbItem, BreadcrumbSeparator } from "@/components/design/PageHeader";
import { DifficultyBadge } from "@/components/design/badges";
import { Card } from "@/components/ui/card";
import { BookOpen, ExternalLink, ChevronLeft, ChevronRight, Layers3, Sparkles } from "lucide-react";

export default function SubjectDetailPage() {
  const params = useParams<{ subjectId: string }>();
  const subjectId = params?.subjectId ?? "";
  const progress = useProgress();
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

        <section className="relative mb-8 overflow-hidden rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8">
          <div className="absolute inset-y-0 right-0 w-1.5" style={{ backgroundColor: getSubjectColor(subject.color) }} />
          <div className="absolute -right-10 -top-20 h-56 w-56 rounded-full opacity-10 blur-2xl" style={{ backgroundColor: getSubjectColor(subject.color) }} />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary"><Sparkles className="h-3.5 w-3.5" /> Subject guide <span className="text-muted-foreground">· {subject.shortName}</span></div>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{subject.name}</h1>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{subject.description}</p>
            </div>
            <div className="flex shrink-0 items-center gap-3 rounded-xl border border-border/70 bg-background/80 px-4 py-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: `${getSubjectColor(subject.color)}18`, color: getSubjectColor(subject.color) }}><Layers3 className="h-5 w-5" /></div>
              <div><p className="text-lg font-semibold leading-none">{subjectTopics.length}</p><p className="mt-1 text-xs text-muted-foreground">learning topics</p></div>
            </div>
          </div>
          <div className="relative mt-6 max-w-lg">
            <div className="mb-2 flex items-center justify-between text-xs"><span className="text-muted-foreground">Your progress</span><span className="font-semibold">{subjectTopics.filter((topic) => progress.topicStatus[topic.id] === "completed").length} of {subjectTopics.length} complete</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full transition-all" style={{ width: `${subjectTopics.length ? Math.round((subjectTopics.filter((topic) => progress.topicStatus[topic.id] === "completed").length / subjectTopics.length) * 100) : 0}%`, backgroundColor: getSubjectColor(subject.color) }} /></div>
          </div>
        </section>

        <div className="mb-4 flex items-end justify-between gap-3"><div><h2 className="text-lg font-semibold tracking-tight">Topics in this subject</h2><p className="mt-1 text-sm text-muted-foreground">Work through the fundamentals, then build on them.</p></div><span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">{subjectTopics.length} topics</span></div>

        {/* Topics grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjectTopics.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-border bg-card p-12 text-center text-muted-foreground">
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
  const progress = useProgress();
  const isCompleted = progress.topicStatus[topic.id] === "completed";
  return (
      <Card className="flex min-h-[220px] flex-col rounded-2xl border-border/80 p-5 shadow-sm card-hover">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div><p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Topic</p><h3 className="font-semibold leading-snug">{topic.name}</h3></div>
        {isCompleted ? <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">Completed</span> : <DifficultyBadge difficulty={topic.difficulty || "Medium"} />}
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3 mb-3">{topic.description}</p>
      <div className="flex items-center justify-between gap-2 mt-auto pt-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium text-muted-foreground">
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

function getSubjectColor(color: string): string {
  const mapping: Record<string, string> = {
    "bg-blue-500": "#2563eb", "bg-emerald-500": "#059669", "bg-violet-500": "#7c3aed",
    "bg-amber-500": "#d97706", "bg-rose-500": "#e11d48", "bg-sky-500": "#0ea5e9", "bg-pink-500": "#ec4899",
  };
  return mapping[color] || "#6b7280";
}
