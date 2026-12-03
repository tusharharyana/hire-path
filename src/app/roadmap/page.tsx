"use client";

import { useState } from "react";
import { ArrowUpAZ, CheckCircle2 } from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { roadmap, topics } from "@/data/index";

export default function RoadmapPage() {
  const progress = useProgress();
  const [activePhase, setActivePhase] = useState<"beginner" | "intermediate" | "advanced" | "all">("all");

  const phases = roadmap.filter((p) => activePhase === "all" ? true : p.id === activePhase);

  const allTopicIds = new Set(roadmap.flatMap((p) => p.topicIds));
  const overallProgress = progress.getProgressPercentage(allTopicIds.size);

  // Phase filter options
  const phaseOptions = [
    { id: "beginner", label: "Beginner" },
    { id: "intermediate", label: "Intermediate" },
    { id: "advanced", label: "Advanced" },
    { id: "all", label: "All" },
  ] as const;

  return (
    <main className="p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center">
            <ArrowUpAZ className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Preparation Roadmap</h1>
            <p className="text-muted-foreground text-sm">Suggested order of study (not an official sequence from the PDF)</p>
          </div>
        </div>

        <div className="mb-6 p-4 rounded-lg border border-border bg-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium">Overall Progress</span>
            <span className="text-sm font-medium">{overallProgress}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between text-xs text-muted-foreground">
            <span>Beginner</span>
            <span>Intermediate</span>
            <span>Advanced</span>
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          {phaseOptions.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActivePhase(id)}
              className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                activePhase === id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:bg-muted"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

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
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const completedCount = phase.topicIds.filter((tid) => progress.topicStatus[tid] === "completed").length;
  const phaseProgress = phase.topicIds.length ? Math.round((completedCount / phase.topicIds.length) * 100) : 0;

  const handleMarkComplete = () => {
    // Mark all topics in this phase as completed
    for (const topicId of phase.topicIds) {
      progress.markTopicCompleted(topicId);
    }
  };

  const handleMarkIncomplete = () => {
    // Reset all topics in this phase to not-started
    for (const topicId of phase.topicIds) {
      progress.toggleTopic(topicId);
    }
  };

  const allComplete = completedCount === phase.topicIds.length && phase.topicIds.length > 0;

  return (
    <div className="p-6 rounded-lg border border-border bg-card flex flex-col">
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold">{phase.name}</h3>
          <span className="text-xs font-medium">{phaseProgress}%</span>
        </div>
        <p className="text-sm text-muted-foreground">{phase.description}</p>
      </div>

      <div className="mb-4 flex-1 overflow-y-auto max-h-80">
        <ul className="space-y-2">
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
      </div>

      <div className="mt-auto pt-4 border-t border-border">
        <button
          onClick={allComplete ? handleMarkIncomplete : handleMarkComplete}
          className={`w-full py-2 rounded-lg border text-sm font-medium transition-colors ${
            allComplete
              ? "border-destructive text-destructive hover:bg-destructive hover:text-white"
              : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          }`}
        >
          {allComplete ? "Mark Phase Incomplete" : "Mark Phase Complete"}
        </button>
      </div>
    </div>
  );
}