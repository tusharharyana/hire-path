"use client";

import Link from "next/link";
import { useState } from "react";
import { useProgress } from "@/hooks/use-progress";
import { roadmap, topics } from "@/data/index";
import { PageHeader } from "@/components/design/PageHeader";
import { StatCard } from "@/components/design/StatCard";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

type PhaseId = "beginner" | "intermediate" | "advanced";

export default function RoadmapPage() {
  const progress = useProgress();
  const [activePhase, setActivePhase] = useState<PhaseId | "all">("all");

  const phases = roadmap.filter((p) => activePhase === "all" ? true : p.id === activePhase);

  const allTopicIds = new Set(roadmap.flatMap((p) => p.topicIds));
  const totalProgress = progress.getProgressPercentage([...allTopicIds]);
  const completedCount = {
    topics: progress.getDomainProgress([...allTopicIds]).completed,
    questions: progress.getCompletedCount().questions,
  };

  const phaseOptions = [
    { id: "beginner", label: "Beginner" },
    { id: "intermediate", label: "Intermediate" },
    { id: "advanced", label: "Advanced" },
    { id: "all", label: "All" },
  ] as const;

  return (
    <main className="flex-1 min-h-0">
      <div className="page-container">
        <PageHeader
          title="Preparation Roadmap"
          description="Comming soon..."
          action={
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              Dashboard
            </Link>
          }
        />

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard
            label="Overall Progress"
            value={`${Math.round(totalProgress)}%`}
            hint={`${completedCount.topics} of ${allTopicIds.size} roadmap topics completed`}
          />
          <StatCard
            label="Solved Questions"
            value={completedCount.questions}
            hint="Questions marked as solved"
          />
          <div className="rounded-xl border bg-card p-5 flex flex-col justify-center">
            <p className="text-sm text-muted-foreground">Phase Progress</p>
            <div className="mt-2 flex gap-1.5">
              {phaseOptions.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => setActivePhase(id as PhaseId)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${activePhase === id
                      ? "border border-primary text-primary"
                      : "border border-border bg-background text-muted-foreground hover:bg-muted"
                    }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-xl border bg-card p-5 flex flex-col justify-center">
            <p className="text-sm text-muted-foreground">Per-phase completion</p>
            <div className="mt-2 space-y-1.5">
              {phases.map((phase) => {
                const phaseTopics = phase.topicIds
                  .map((tid) => topics.find((t) => t.id === tid))
                  .filter((t): t is typeof topics[number] => Boolean(t));
                const completed = phaseTopics.filter((t) => progress.topicStatus[t.id] === "completed").length;
                const total = phaseTopics.length;
                const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
                return (
                  <div key={phase.id} className="flex items-center gap-2 text-xs">
                    <span className="w-20 truncate text-muted-foreground">{phase.name.replace(" (", "").replace(")", "")}</span>
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="w-10 text-right text-muted-foreground">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Phase cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {phases.map((phase) => (
            <PhaseCard key={phase.id} phase={phase} progress={progress} />
          ))}
        </div>
      </div>
    </main>
  );
}

function PhaseCard({
  phase,
  progress,
}: {
  phase: { id: string; name: string; description: string; topicIds: string[] };
  progress: ReturnType<typeof useProgress>;
}) {
  const phaseTopics = phase.topicIds
    .map((tid) => topics.find((t) => t.id === tid))
    .filter((t): t is typeof topics[number] => Boolean(t));
  const completedCount = phase.topicIds.filter((tid) => progress.topicStatus[tid] === "completed").length;
  const phaseProgress = phase.topicIds.length ? Math.round((completedCount / phase.topicIds.length) * 100) : 0;
  const allComplete = completedCount === phase.topicIds.length && phase.topicIds.length > 0;

  return (
    <Card className="p-6 border-hover flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold">{phase.name}</h3>
        <span className="text-sm font-medium">{phaseProgress}%</span>
      </div>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{phase.description}</p>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-1 text-xs">
          <span className="text-muted-foreground">{phaseProgress}% complete</span>
          <span className="text-muted-foreground">{completedCount}/{phase.topicIds.length}</span>
        </div>
        <Progress value={phaseProgress} className="h-2" />
      </div>

      <ul className="space-y-2 flex-1">
        {phaseTopics.map((topic) => {
          const isCompleted = progress.topicStatus[topic.id] === "completed";
          return (
            <li key={topic.id} className="flex items-start gap-2 text-sm">
              {isCompleted && (
                <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" aria-hidden="true" />
              )}
              <span className={`text-sm ${isCompleted ? "line-through text-muted-foreground" : "text-foreground"}`}>{topic.name}</span>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto pt-4 border-t border-border">
        {allComplete ? (
          <button
            onClick={() => {
              for (const topicId of phase.topicIds) {
                progress.toggleTopic(topicId);
              }
            }}
            className="w-full py-2 rounded-lg border border-destructive text-destructive text-sm font-medium transition-colors hover:bg-destructive hover:text-white"
          >
            Mark Phase Incomplete
          </button>
        ) : (
          <button
            onClick={() => {
              for (const topicId of phase.topicIds) {
                progress.markTopicCompleted(topicId);
              }
            }}
            className="w-full py-2 rounded-lg border border-primary text-primary text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Mark Phase Complete
          </button>
        )}
      </div>
    </Card>
  );
}
