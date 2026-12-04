"use client";

import Link from "next/link";
import { BookOpen, Clock, ExternalLink, ChevronRight } from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { hackerRankSubjects, hackerRankStats } from "@/data/hackerrank-syllabus";
import { PageHeader, BreadcrumbItem, BreadcrumbSeparator } from "@/components/design/PageHeader";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

function subjectBadgeColor(color: string): string {
  const mapping: Record<string, string> = {
    "bg-blue-500": "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    "bg-emerald-500": "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
    "bg-violet-500": "bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400",
    "bg-amber-500": "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
    "bg-rose-500": "bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400",
    "bg-sky-500": "bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400",
    "bg-pink-500": "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
  };
  return mapping[color] ?? "bg-muted text-muted-foreground";
}

function getSubjectColorHex(color: string): string {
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

export default function HackerRankPreparationPage() {
  const progress = useProgress();

  const subjects = hackerRankSubjects;
  const stats = hackerRankStats;

  // Count total topics across all subjects for overall progress
  const allSubjectTopicIds: string[] = [];
  subjects.forEach((s) => {
    s.units.forEach((u) => {
      u.topics.forEach((t) => {
        allSubjectTopicIds.push(t.id);
      });
    });
  });
  const overallProgress = progress.getOverallCompletion(allSubjectTopicIds);
  const completedTopics = Object.values(progress.topicStatus).filter(
    (status) => status === "completed"
  ).length;

  const unitBySubject: Record<string, number> = {};
  subjects.forEach((s) => {
    unitBySubject[s.id] = s.units.length;
  });


  return (
    <main className="flex-1 min-h-0">
      <div className="page-container">
        <PageHeader
          title="HackerRank Preparation"
          description={
            <>
              Guided preparation for the HackerRank assessment across {subjects.length} subjects.{" "}
              Work through every unit from basic to advanced, track progress, and resume where you left off.
            </>
          }
          breadcrumb={
            <>
              <BreadcrumbItem href="/">Home</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem isActive>HackerRank Preparation</BreadcrumbItem>
            </>
          }
        />

        {/* Stats overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-9">
          <Card className="p-4 rounded-2xl border-border/80 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Overall Progress</p>
                <p className="text-2xl font-semibold tracking-tight">{overallProgress}%</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 rounded-2xl border-border/80 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Total Subjects</p>
                <p className="text-2xl font-semibold tracking-tight">{subjects.length}</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 rounded-2xl border-border/80 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <ExternalLink className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Total Units</p>
                <p className="text-2xl font-semibold tracking-tight">{stats.totalUnits}</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 rounded-2xl border-border/80 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Completed Units</p>
                <p className="text-2xl font-semibold tracking-tight">{completedTopics}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Overall progress bar */}
        <section className="mb-9">
          <div className="flex items-center justify-between mb-2 text-sm">
            <span className="text-muted-foreground">Overall completion</span>
            <span className="font-medium text-foreground">{completedTopics} / {allSubjectTopicIds.length} topics completed</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <Progress value={overallProgress} />
          </div>
        </section>

        {/* Subject cards */}
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">Subjects</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Pick a subject to begin. Topics are arranged from basic to advanced.
            </p>
          </div>
          <Link
            href="#"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary underline-offset-4 hover:underline transition-colors"
          >
            View all resources <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((subject) => {
            const unitCount = unitBySubject[subject.id] ?? 0;
            const totalTopicsInSubject = subject.units.reduce(
              (sum, u) => sum + u.topics.length,
              0
            );
            const { percentage } = progress.getSubjectProgress(totalTopicsInSubject);
            const colorHex = getSubjectColorHex(subject.color);
            return (
              <Link
                key={subject.id}
                href={`/hackerrank-preparation/subject/${subject.id}`}
                className={cn(
                  "group relative flex flex-col rounded-2xl border border-border/80 bg-card p-5 shadow-sm card-hover",
                  "overflow-hidden"
                )}
              >
                <div className="absolute inset-x-0 top-0 h-1 opacity-80" style={{ backgroundColor: colorHex }} />
                <div className="flex items-start justify-between gap-3 w-full mb-3">
                  <div className="flex items-center gap-2">
                    <div className="h-10 w-10 rounded-2xl flex items-center justify-center font-bold text-xs shadow-sm ring-4 ring-background" style={{ backgroundColor: `${colorHex}18`, color: colorHex }}>
                      {subject.shortName.slice(0, 3).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold leading-tight">{subject.name}</h3>
                      <p className="mt-1 text-[11px] text-muted-foreground leading-none">
                        {subject.shortName}
                      </p>
                    </div>
                  </div>
                  <span className={cn("inline-flex shrink-0 items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold", subjectBadgeColor(subject.color))}>
                    <BookOpen className="h-3 w-3" /> {unitCount} units
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3 mb-auto">{subject.description}</p>
                <div className="mt-4 pt-4 border-t border-border/60">
                  <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
                    <span>Progress</span>
                    <span className="font-medium">{percentage}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full transition-all" style={{ width: `${percentage}%`, backgroundColor: colorHex }} />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {subject.units.reduce((sum, u) => sum + u.topics.length, 0)} topics
                  </span>
                  <Link
                    href={`/hackerrank-preparation/subject/${subject.id}`}
                    className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-primary underline-offset-4 hover:underline transition-colors"
                  >
                    Continue Learning <ChevronRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Footer hint */}
        <div className="mt-10 rounded-xl bg-secondary p-5 text-center text-sm">
          <p className="text-muted-foreground">
            <span className="font-medium">Tip:</span> Start with your own subject, then spend time on DSA,
            since it appears in almost every placement test. Practise on HackerRank itself before the test
            so you are comfortable with its editor, test cases, and time limits.
          </p>
        </div>
      </div>
    </main>
  );
}
