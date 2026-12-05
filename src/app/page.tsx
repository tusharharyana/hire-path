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
  Sparkles,
} from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { domains } from "@/data/index";
import { PageHeader } from "@/components/design/PageHeader";
import { StatCard } from "@/components/design/StatCard";
import { DifficultyBadge } from "@/components/design/badges";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const progress = useProgress();

  const allTopicIds = domains.flatMap((s) => s.topicIds);
  const total = allTopicIds.length;
  const overallProgress = progress.getProgressPercentage(allTopicIds);
  const completedCount = {
    topics: progress.getDomainProgress(allTopicIds).completed,
    questions: progress.getCompletedCount().questions,
  };

  // domain progress
  const domainProgress = domains.map((domain) => {
    const domainTopicIds = domain.topicIds;
    const completed = domainTopicIds.filter(
      (tid) => progress.topicStatus[tid] === "completed",
    ).length;
    const percentage =
      domainTopicIds.length > 0
        ? Math.round((completed / domainTopicIds.length) * 100)
        : 0;
    return { domain, completed, total: domainTopicIds.length, percentage };
  });

  return (
    <main className="flex-1 min-h-0">
      {/* Header */}
      <div className="page-container">
        <PageHeader
          title="A Guided Path to Your Dream Career."
          description={
            <>
              Prepare for your next opportunity across{" "}
              <span className="font-medium">{domains.length} core domains</span> with guided learning, coding practice, and interview preparation — all in one place.
            </>
          }
          action={
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-1.5 rounded-xl border border-input bg-background px-4 py-2.5 text-sm font-medium shadow-sm transition-colors hover:bg-accent"
            >
              Go to Roadmap <ChevronRight className="h-4 w-4" />
            </Link>
          }
        />

        <section className="relative mb-7 overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-violet-700 p-6 text-white shadow-lg shadow-primary/15 sm:p-8">
          <div className="absolute -right-8 -top-14 h-56 w-56 rounded-full border border-white/10" />
          <div className="absolute -right-2 -top-8 h-44 w-44 rounded-full border border-white/10" />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white/90">
                <Sparkles className="h-3.5 w-3.5" /> Your next step
              </div>
              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Small steps make strong preparation.</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{completedCount.topics === 0 ? "Start with a domain that matters for your target role and complete your first topic today." : `You’ve completed ${completedCount.topics} ${completedCount.topics === 1 ? "topic" : "topics"}. Keep building your interview readiness one concept at a time.`}</p>
            </div>
            <Link href={completedCount.topics === 0 ? "/domains" : "/roadmap"} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-primary shadow-sm transition-transform hover:-translate-y-0.5">
              {completedCount.topics === 0 ? "Explore domains" : "Continue learning"}<ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-9">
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
            hint={`of ${total} total topics`}
            accent
            icon={<BookOpen className="h-5 w-5 text-primary flex-shrink-0" />}
          />
        </div>

        {/* Quick actions */}
        <div className="mb-8">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div><h2 className="text-lg font-semibold tracking-tight">Pick up a track</h2><p className="mt-1 text-sm text-muted-foreground">Choose what you want to work on next.</p></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            <QuickActionCard
              icon={BookOpen}
              label="Start with a Domain"
              description="Pick a domain and work through its topics"
              href="/domains"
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

        {/* domain overview */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold tracking-tight mb-4">Your domains</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {domainProgress.map(({ domain, completed, total, percentage }) => (
              <DomainProgressCard
                key={domain.id}
                domain={domain}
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
        "group rounded-2xl border border-border/80 bg-card p-5 shadow-sm card-hover",
        "flex flex-col gap-2",
      )}
    >
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
      <h3 className="font-semibold text-sm">{label}</h3>
      <p className="text-xs text-muted-foreground line-clamp-2">{description}</p>
    </Link>
  );
}

function DomainProgressCard({
  domain,
  completed,
  total,
  percentage,
}: {
  domain: { id: string; name: string; shortName: string; color: string };
  completed: number;
  total: number;
  percentage: number;
}) {
  return (
    <Card className="rounded-2xl border-border/80 p-5 shadow-sm card-hover">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{domain.name}</h3>
          <p className="text-xs text-muted-foreground">
            {domain.shortName} · {completed}/{total} topics
          </p>
        </div>
        <div className="flex-shrink-0 h-9 w-9 rounded-xl bg-primary/10 border border-primary/10 flex items-center justify-center text-primary">
          <span className="text-[10px] font-semibold">{domain.shortName}</span>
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
