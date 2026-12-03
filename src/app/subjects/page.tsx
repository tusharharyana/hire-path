"use client";

import Link from "next/link";
import { useState } from "react";
import { subjects, subjectById, topics } from "@/data/index";
import type { Topic } from "@/types";
import { PageHeader } from "@/components/design/PageHeader";
import { SearchInput } from "@/components/design/SearchInput";
import { FilterSelect } from "@/components/design/FilterSelect";
import { DifficultyBadge } from "@/components/design/badges";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { BookOpen, ExternalLink, ChevronRight } from "lucide-react";

interface SubjectCardProps {
  subject: {
    id: string;
    name: string;
    shortName: string;
    color: string;
    description: string;
    topicIds: string[];
  };
  topicCount: number;
  completedCount: number;
  onClick: () => void;
}

export default function SubjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);

  const filteredSubjects = subjects.filter((subject) => {
    const matchesSearch =
      subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subject.shortName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const getSubjectTopics = (subjectId: string) => {
    const topicIds = subjectById[subjectId]?.topicIds || [];
    return topicIds
      .map((id: string) => topics.find((t: Topic) => t.id === id))
      .filter((t): t is Topic => Boolean(t));
  };

  return (
    <main className="flex-1 min-h-0">
      <div className="page-container">
        <PageHeader
          title="Subjects"
          description={
            <>
              Choose a domain to explore its topics, learning resources, and practice questions.
            </>
          }
          action={
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-1.5 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              Go to Roadmap
            </Link>
          }
        />

        {/* Search */}
        <div className="mb-6 w-full max-w-md">
          <SearchInput
            placeholder="Search subjects or topics..."
            value={searchQuery}
            onChange={setSearchQuery}
          />
        </div>

        {/* Subject cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSubjects.map((subject) => {
            const subjectTopics = getSubjectTopics(subject.id);
            return (
              <SubjectCard
                key={subject.id}
                subject={subject}
                topicCount={subjectTopics.length}
                completedCount={0}
                onClick={() => setSelectedSubjectId(subject.id)}
              />
            );
          })}
          {filteredSubjects.length === 0 && (
            <div className="col-span-3 p-12 text-center text-muted-foreground">
              <p>No subjects match your search.</p>
            </div>
          )}
        </div>

        {/* Inline subject detail */}
        {selectedSubjectId ? (
          <div className="mt-8 bg-card rounded-xl border border-border shadow-sm">
            <SubjectDetail subjectId={selectedSubjectId} getSubjectTopics={getSubjectTopics} />
          </div>
        ) : null}
      </div>
    </main>
  );
}

function SubjectCard({
  subject,
  topicCount,
  onClick,
}: SubjectCardProps) {
  const colorMap: Record<string, string> = {
    "bg-blue-500": "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    "bg-emerald-500": "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
    "bg-violet-500": "bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400",
    "bg-amber-500": "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
    "bg-rose-500": "bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400",
    "bg-sky-500": "bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400",
    "bg-pink-500": "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
  };

  return (
    <Link
      href={`/subjects/${subject.id}`}
      className={cn(
        "group rounded-xl border border-border bg-card p-5 card-hover flex flex-col",
        "flex items-center gap-3 cursor-pointer",
      )}
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-3">
          <div
            className="h-10 w-10 rounded-lg flex items-center justify-center font-bold text-sm shadow-sm"
            style={{ backgroundColor: getSubjectColor(subject.color) }}
          >
            {subject.shortName}
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold leading-tight">{subject.name}</h3>
            <p className="text-[11px] text-muted-foreground leading-none">
              {subject.shortName}
            </p>
          </div>
        </div>
        <span className={cn("inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium", colorMap[subject.color])}>
          {topicCount} topics
        </span>
      </div>
      <p className="mt-2 text-xs text-muted-foreground line-clamp-2">{subject.description}</p>
      <div className="mt-auto pt-3 flex items-center gap-2 text-xs font-medium text-muted-foreground">
        <span>Explore topics</span>
        <ChevronRight className="h-3 w-3 opacity-50 group-hover:opacity-100 transition-opacity" />
      </div>
    </Link>
  );
}

function SubjectDetail({ subjectId, getSubjectTopics }: { subjectId: string; getSubjectTopics: (id: string) => Topic[] }) {
  const subject = getSubjectById(subjectId);
  const subjectTopics = getSubjectTopics(subjectId);

  if (!subject) return null;

  return (
    <div>
      <div className="flex items-start gap-3 mb-6">
        <div className="flex-shrink-0 h-12 w-12 rounded-xl flex items-center justify-center text-white shadow-lg">
          {subject.shortName}
        </div>
        <div className="flex-1 min-w-0">
          <Link
            href="/subjects"
            className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-1"
          >
            <span aria-hidden="true">←</span>
            Back to Subjects
          </Link>
          <h2 className="text-2xl font-bold tracking-tight">{subject.name}</h2>
          <p className="text-muted-foreground text-sm mt-1">{subject.description}</p>
          <div className="mt-3 flex items-center gap-1.5">
            <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              {subjectTopics.length} topics
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjectTopics.map((topic) => (
          <TopicCard key={topic.id} topic={topic} subjectId={subject.id} />
        ))}
        {subjectTopics.length === 0 && (
          <div className="col-span-3 p-12 text-center text-muted-foreground">
            <p>No topics found for this subject.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function TopicCard({ topic, subjectId }: { topic: Topic; subjectId: string }) {
  const topicResources = topic.resourceIds.length;
  return (
    <Card className="p-4 card-hover">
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
          {topicResources > 0 && (
            <span className="flex items-center gap-1">
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
              {topicResources} resources
            </span>
          )}
        </div>
        <Link
          href={`/subjects/${subjectId}/${topic.id}`}
          className="inline-flex items-center gap-1 text-xs font-medium text-primary underline-offset-4 hover:underline transition-colors"
        >
          View topic <span className="hidden sm:inline">→</span>
        </Link>
      </div>
    </Card>
  );
}

function getSubjectById(id: string) {
  return subjects.find((s) => s.id === id);
}

function getSubjectColor(color: string): string {
  const mapping: Record<string, string> = {
    "bg-blue-500": "#2563eb",
    "bg-emerald-500": "#059669",
    "bg-violet-500": "#7c3aed",
    "bg-amber-500": "#d97706",
    "bg-rose-500": "#e11d48",
    "bg-sky-500": "#0ea5e9",
    "bg-pink-500": "#ec4899",
  };
  return mapping[color] || "#6b7280";
}

export {};