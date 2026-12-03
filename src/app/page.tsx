"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BookOpen,
  LayoutDashboard,
  ArrowUpAZ,
  ExternalLink,
  Menu,
  Building2,
  ChevronRight,
  TrendingUp,
  Clock,
} from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { subjects } from "@/data/index";
import { PageHeader } from "@/components/design/PageHeader";
import { StatCard } from "@/components/design/StatCard";
import { DifficultyBadge } from "@/components/design/badges";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const progress = useProgress();

  const allTopicIds = subjects.flatMap((s) => s.topicIds);
  const total = allTopicIds.length;
  const overallProgress = progress.getProgressPercentage(total);
  const completedCount = progress.getCompletedCount();

  // Subject progress
  const subjectProgress = subjects.map((subject) => {
    const subjectTopicIds = subject.topicIds;
    const completed = subjectTopicIds.filter(
      (tid) => progress.topicStatus[tid] === "completed",
    ).length;
    const percentage =
      subjectTopicIds.length > 0
        ? Math.round((completed / subjectTopicIds.length) * 100)
        : 0;
    return { subject, completed, total: subjectTopicIds.length, percentage };
  });

  return (
    <main className="flex-1 min-h-0">
      {/* Header */}
      <div className="page-container">
        <PageHeader
          title="Dashboard"
          description={
            <>
              Prepare for technical interviews and assessments across{" "}
              <span className="font-medium">{subjects.length}</span>{" "}
              technical domains. Track your progress and pick up where you left off.
            </>
          }
          action={
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-1.5 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              Go to Roadmap <ChevronRight className="h-4 w-4" />
            </Link>
          }
        />

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            label="Overall Progress"
            value={`${overallProgress}%`}
            hint={`${completedCount.topics} of ${total} topics completed`}
            icon={<TrendingUp className="h-5 w-5 text-primary flex-shrink-0" />}
          />
          <StatCard
            label="Solved Questions"
            value={completedCount.questions}
            hint="Questions marked as solved"
            icon={<Clock className="h-5 w-5 text-primary flex-shrink-0" />}
          />
          <StatCard
            label="Bookmarked"
            value={progress.bookmarkedQuestions.length}
            hint="Saved questions to revisit"
            icon={<Building2 className="h-5 w-5 text-primary flex-shrink-0" />}
          />
          <StatCard
            label="Completed Topics"
            value={completedCount.topics}
            hint="of {total} total topics"
            accent
            icon={<BookOpen className="h-5 w-5 text-primary flex-shrink-0" />}
          />
        </div>

        {/* Quick actions */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Quick actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            <QuickActionCard
              icon={BookOpen}
              label="Start with a Subject"
              description="Pick a domain and work through its topics"
              href="/subjects"
            />
            <QuickActionCard
              icon={ArrowUpAZ}
              label="Preparation Roadmap"
              description="Guided path from beginner to advanced"
              href="/roadmap"
            />
            <QuickActionCard
              icon={Menu}
              label="Practice Questions"
              description="Filter and practice interview questions"
              href="/questions"
            />
            <QuickActionCard
              icon={ExternalLink}
              label="Learning Resources"
              description="Verified links for every topic"
              href="/resources"
            />
          </div>
        </div>

        {/* Subject overview */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Subjects at a glance</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {subjectProgress.map(({ subject, completed, total, percentage }) => (
              <SubjectProgressCard
                key={subject.id}
                subject={subject}
                completed={completed}
                total={total}
                percentage={percentage}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

function QuickActionCard({
  icon: Icon,
  label,
  description,
  href,
}: {
  icon: React.ElementType;
  label: string;
  description: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group rounded-xl border border-border bg-card p-5 card-hover",
        "flex flex-col gap-2",
      )}
    >
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
      <h3 className="font-semibold text-sm">{label}</h3>
      <p className="text-xs text-muted-foreground line-clamp-2">{description}</p>
    </Link>
  );
}

function SubjectProgressCard({
  subject,
  completed,
  total,
  percentage,
}: {
  subject: { id: string; name: string; shortName: string; color: string };
  completed: number;
  total: number;
  percentage: number;
}) {
  return (
    <Card className="p-4 card-hover">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{subject.name}</h3>
          <p className="text-xs text-muted-foreground">
            {subject.shortName} · {completed}/{total} topics
          </p>
        </div>
        <div className="flex-shrink-0 h-8 w-8 rounded-full border border-foreground/10 flex items-center justify-center">
          <span className="text-[10px] font-semibold">{subject.shortName}</span>
        </div>
      </div>
      <div className="mt-3">
        <div className="flex items-center justify-between mb-1 text-xs">
          <span className="text-muted-foreground">{percentage}% complete</span>
        </div>
        <Progress value={percentage} className="h-2" />
      </div>
    </Card>
  );
}