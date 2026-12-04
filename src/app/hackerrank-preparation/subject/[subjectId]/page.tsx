"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { BookOpen, ExternalLink, ChevronLeft, ChevronRight, Code2, Check, CheckCircle2 } from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { hackerRankSubjectById } from "@/data/hackerrank-syllabus";
import { getLessonSlugForSubtopic } from "@/data/topic-lessons";
import { PageHeader, BreadcrumbItem, BreadcrumbSeparator } from "@/components/design/PageHeader";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export default function HackerRankSubjectPage() {
  const params = useParams<{ subjectId: string }>();
  const subjectId = params?.subjectId ?? "";

  const subject = hackerRankSubjectById[subjectId];
  const progress = useProgress();

  if (!subject) {
    return (
      <div className="page-container">
        <PageHeader title="Not found" description="Subject not found." action={<Link href="/hackerrank-preparation" className="text-primary underline">← Back to HackerRank Preparation</Link>} />
      </div>
    );
  }

  // Progress tracking for this subject
  const subjectTopicIds: string[] = [];
  subject.units.forEach((unit) => {
    unit.topics.forEach((topic) => {
      subjectTopicIds.push(topic.id);
    });
  });

  // Initialize lastVisitedUnit if not set
  const storedLastVisited = progress.getLastVisitedUnit(subjectId);
  if (!storedLastVisited) {
    progress.setLastVisitedUnit(subjectId, subject.units[0]?.id ?? "");
  }

  const lastVisitedUnitId = progress.getLastVisitedUnit(subjectId) ?? subject.units[0]?.id ?? "";

  // Current unit index
  const currentUnitIndex = subject.units.findIndex((u) => u.id === lastVisitedUnitId);

  // Total topics for this subject
  const totalSubjectTopics = subjectTopicIds.length;
  const { percentage: subjectPct } = progress.getSubjectProgress(totalSubjectTopics);

  // Calculate overall completion for this subject from progress
  const completedTopicCount = Object.values(progress.topicStatus).filter(
    (status) => status === "completed"
  ).length;

  // Determine previous and next units
  const prevUnit = currentUnitIndex > 0 ? subject.units[currentUnitIndex - 1] : null;
  const nextUnit = currentUnitIndex < subject.units.length - 1 ? subject.units[currentUnitIndex + 1] : null;

  const colorHex = subjectColorHex(subject.color);

  return (
    <main className="flex-1 min-h-0">
      <div className="page-container">
        {/* Breadcrumb */}
        <nav className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground" aria-label="Breadcrumb">
          <BreadcrumbItem href="/">Home</BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem href="/hackerrank-preparation">HackerRank Preparation</BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem isActive>{subject.name}</BreadcrumbItem>
        </nav>

        {/* Header section */}
        <section className="relative mb-8 overflow-hidden rounded-2xl border border-border/70 bg-card p-6 shadow-sm">
          <div className="absolute inset-y-0 right-0 w-1.5" style={{ backgroundColor: colorHex }} />
          <div className="absolute -right-10 -top-20 h-56 w-56 rounded-full opacity-10 blur-2xl" style={{ backgroundColor: colorHex }} />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary">
                <Code2 className="h-3.5 w-3.5" /> Subject guide {subject.shortName}
              </div>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{subject.name}</h1>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{subject.description}</p>
            </div>
            <div className="flex shrink-0 items-center gap-3 rounded-xl border border-border/70 bg-background/80 px-4 py-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${colorHex}18 text-primary`}>
                <Code2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-semibold leading-none">{totalSubjectTopics}</p>
                <p className="mt-1 text-xs text-muted-foreground">topics</p>
              </div>
            </div>
          </div>
          <section className="relative mt-6 max-w-lg">
            <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
              <span className="text-muted-foreground">Your progress</span>
              <span className="font-semibold">{completedTopicCount} of {totalSubjectTopics} complete</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <Progress value={subjectPct} />
            </div>
          </section>
        </section>

        {/* Unit accordions section */}
        <section className="mb-8">
          <div className="flex items-end justify-between gap-3 mb-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">Units</h2>
              <p className="mt-1 text-sm text-muted-foreground">Work through units from basic to advanced.</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <span>{subject.units.length} units</span>
              {subjectPct > 0 ? ` — {completedTopicCount} complete` : ""}
            </div>
          </div>

          {/* Unit accordions */}
          <div className="space-y-3">
            {subject.units.map((unit, unitIndex) => {
              const unitTopicCount = unit.topics.length;
              const unitCompletedCount = unit.topics.filter(
                (t) => progress.topicStatus[t.id] === "completed"
              ).length;
              const unitPct = unitTopicCount > 0 ? Math.round((unitCompletedCount / unitTopicCount) * 100) : 0;
              const isLastVisited = unit.id === lastVisitedUnitId;
              const isCompleted = unitCompletedCount === unitTopicCount && unitTopicCount > 0;

              return (
                <Accordion key={unit.id} type="single" collapsible defaultValue={isLastVisited ? unit.id : undefined}>
                  <AccordionItem value={unit.id}>
                    <AccordionTrigger className={cn(
                      "flex flex-col gap-2",
                      isCompleted && "bg-emerald-50 border-emerald-100 dark:bg-emerald-900/30 dark:border-emerald-800",
                      isLastVisited && !isCompleted && "bg-primary/5 border-primary/10"
                    )}>
                      <div className="flex items-center justify-between gap-3 w-full">
                        <div className="flex items-center gap-2">
                          {/* Unit completion indicator badge */}
                          <span className={cn(
                            "inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-semibold",
                            isCompleted
                              ? "bg-emerald-500 text-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-300"
                              : unitPct > 0
                                ? "bg-primary/20 text-primary"
                                : "bg-muted/30 text-muted-foreground"
                          )}>
                            {isCompleted ? (
                              <>
                                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                Completed
                              </>
                            ) : unitPct > 0 ? (
                              <>
                                <Progress value={unitPct} className="h-2 w-16 rounded" />
                                {unitPct}%
                              </>
                            ) : (
                              <>
                                <BookOpen className="h-3 w-3" />
                                {unitTopicCount} topics
                              </>
                            )}
                          </span>
                          <span className="text-sm font-medium">
                            <svg className="h-4 w-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 3h14M5 12h14M5 21h14" />
                            </svg>
                            {unit.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {unitIndex > 0 && (
                            <button
                              onClick={() => progress.setLastVisitedUnit(subjectId, subject.units[unitIndex - 1].id)}
                              className="text-muted-foreground hover:text-primary transition-colors p-1 rounded-lg hover:bg-primary/5"
                              aria-label="Previous unit"
                            >
                              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                            </button>
                          )}
                          {unitIndex < subject.units.length - 1 && (
                            <button
                              onClick={() => progress.setLastVisitedUnit(subjectId, subject.units[unitIndex + 1].id)}
                              className="text-muted-foreground hover:text-primary transition-colors p-1 rounded-lg hover:bg-primary/5"
                              aria-label="Next unit"
                            >
                              <ChevronRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-4 pb-2">
                        {unit.topics.map((topic) => {
                          const isTopicCompleted = progress.topicStatus[topic.id] === "completed";

                          return (
                            <Card
                              key={topic.id}
                              className={cn(
                                "p-4 rounded-xl border-border/80 bg-card/50 transition-colors",
                                isTopicCompleted && "bg-emerald-50 border-emerald-200 dark:bg-emerald-900/30 dark:border-emerald-800",
                                !isTopicCompleted && "hover:bg-primary/5 dark:hover:bg-primary/50"
                              )}
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex items-center gap-2 flex-shrink-0">
                                  {/* Checkbox for marking topic completed */}
                                  <button
                                    onClick={() => progress.markTopicCompleted(topic.id)}
                                    type="button"
                                    className={cn(
                                      "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors",
                                      isTopicCompleted
                                        ? "bg-emerald-500 text-emerald-100 border-emerald-500"
                                        : "bg-background border-muted hover:bg-primary/20 dark:hover:bg-primary/20 dark:border-muted"
                                    )}
                                    aria-label={isTopicCompleted ? "Mark topic as not started" : "Mark topic as completed"}
                                  >
                                    {isTopicCompleted ? (
                                      <CheckCircle2 className="h-3 w-3 text-emerald-300" aria-hidden="true" />
                                    ) : (
                                      <Check className="h-2.5 w-2.5" aria-hidden="true" />
                                    )}
                                  </button>
                                  <span className={cn("text-sm font-medium", isTopicCompleted ? "line-through text-emerald-700" : "text-foreground")}>
                                    {topic.name}
                                  </span>
                                </div>

                                {/* Topic completion state display */}
                                <div className="flex items-center gap-2 text-xs text-muted-foreground ml-3">
                                  {isTopicCompleted ? (
                                    <span className="text-emerald-600">Completed</span>
                                  ) : (
                                    <span className="text-amber-600 text-[10px] font-medium">Medium</span>
                                  )}
                                </div>
                              </div>

                              {/* Subtopics - displayed as a compact list */}
                              {topic.subtopics.length > 0 && (
                                <div className="mt-3 ml-7 text-xs text-muted-foreground space-y-1">
                                  {topic.subtopics.map((subtopic, si) => {
                                    const lessonSlug = getLessonSlugForSubtopic(subtopic);
                                    return (
                                      <span key={si} className="flex items-center gap-1">
                                        <Check className="h-2 w-2 text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                                        {lessonSlug ? (
                                          <Link
                                            href={`/hackerrank-preparation/subject/${subjectId}/topic/${lessonSlug}`}
                                            className="text-xs font-medium text-primary underline-offset-4 hover:underline transition-colors"
                                          >
                                            {subtopic}
                                          </Link>
                                        ) : (
                                          subtopic
                                        )}
                                      </span>
                                    );
                                  })}
                                </div>
                              )}

                              {/* Learning Resources - "Learn & Practise" section */}
                              {topic.learningResources.length > 0 && (
                                <div className="mt-3 ml-7 space-y-2">
                                  <div className="text-xs font-medium text-primary flex items-center gap-1">
                                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                                    Learn & Practise
                                  </div>
                                  <div className="space-y-1">
                                    {topic.learningResources.map((resource) => (
                                      <Link
                                        key={resource.id}
                                        href={resource.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors"
                                      >
                                        <ExternalLink className="h-3 w-3 flex-shrink-0" aria-hidden="true" />
                                        <span className="truncate max-w-xs">{resource.title}</span>
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </Card>
                          );
                        })}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              );
            })}
          </div>
        </section>

        {/* Navigation: Previous/Next unit and Back to Subjects */}
        <section className="pt-8 border-t border-border/60">
          <div className="flex flex-wrap gap-3">
            {prevUnit && (
              <button
                onClick={() => progress.setLastVisitedUnit(subjectId, prevUnit.id)}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-primary bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous Unit: {prevUnit.title}</span>
              </button>
            )}
            {nextUnit && (
              <button
                onClick={() => progress.setLastVisitedUnit(subjectId, nextUnit.id)}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-primary bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-colors"
              >
                <span>Next Unit: {nextUnit.title}</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <Link
              href="/hackerrank-preparation"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-muted-foreground bg-muted/5 border border-muted/10 hover:bg-muted/10 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Back to Subjects
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

function subjectColorHex(color: string): string {
  const mapping: Record<string, string> = {
    "bg-blue-500": "#2563eb",
    "bg-emerald-500": "#059669",
    "bg-violet-500": "#7c3aed",
    "bg-amber-500": "#d97706",
    "bg-rose-500": "#e11d48",
    "bg-sky-500": "#0ea5e9",
    "bg-pink-500": "#ec4899",
  };
  return mapping[color] ?? "#6b7280";
}