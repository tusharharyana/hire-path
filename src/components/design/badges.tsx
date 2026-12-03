"use client";

import { cn } from "@/lib/utils";

export function DifficultyBadge({ difficulty, size = "sm" }: { difficulty: string; size?: "sm" | "md" }) {
  const styles: Record<string, string> = {
    Easy: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
    Medium: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
    Hard: "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400",
  };
  const padding = size === "md" ? "px-2.5 py-1" : "px-2 py-0.5";
  const textSize = size === "md" ? "text-xs" : "text-[11px]";

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full",
        styles[difficulty] ?? styles.Medium,
        padding,
        textSize,
      )}
    >
      {difficulty}
    </span>
  );
}

export function TypeBadge({ type }: { type: string }) {
  const labels: Record<string, string> = {
    mcq: "MCQ",
    coding: "Coding",
    output: "Output",
    "short-answer": "Short Ans",
    concept: "Concept",
    assignment: "Assignment",
  };
  const icons: Record<string, string> = {
    mcq: "HelpCircle",
    coding: "Code",
    output: "ClipboardList",
    "short-answer": "BookOpen",
    concept: "Star",
    assignment: "FileText",
  };

  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-primary/10 text-primary">
      <span className="capitalize">{labels[type] ?? type}</span>
    </span>
  );
}

export function ResourceTypeBadge({ type }: { type: string }) {
  const labels: Record<string, string> = {
    Article: "Article",
    Video: "Video",
    "Interactive Tutorial": "Interactive",
    Practice: "Practice",
  };

  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-muted text-muted-foreground">
      {labels[type] ?? type}
    </span>
  );
}

export function ResourceDifficultyBadge({ difficulty }: { difficulty: string }) {
  const styles: Record<string, string> = {
    Beginner: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
    Intermediate: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
    Advanced: "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400",
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${styles[difficulty] ?? styles.Intermediate}`}>
      {difficulty}
    </span>
  );
}

export function FeedbackCategoryBadge({ category }: { category: string }) {
  const styles: Record<string, string> = {
    experience: "bg-primary/10 text-primary",
    struggle: "bg-destructive/10 text-destructive",
    request: "bg-accent/10 text-accent-foreground",
    tip: "bg-success/10 text-success",
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${styles[category] ?? styles.experience}`}>
      {category}
    </span>
  );
}

export function VerifiedBadge({ verified = true }: { verified?: boolean }) {
  if (!verified) return null;
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
      Verified
    </span>
  );
}

export function NeedsReviewBadge({ needsReview }: { needsReview?: boolean }) {
  if (!needsReview) return null;
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
      Needs Review
    </span>
  );
}

export function CompanyFeedbackBadge({ feedbackType }: { feedbackType: string }) {
  if (feedbackType === "struggle") {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-destructive/10 text-destructive">
        Struggle
      </span>
    );
  }
  if (feedbackType === "experience") {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
        Experience
      </span>
    );
  }
  return null;
}

export function SourceBadge({ source }: { source: string }) {
  return (
    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-muted text-muted-foreground">
      {source}
    </span>
  );
}