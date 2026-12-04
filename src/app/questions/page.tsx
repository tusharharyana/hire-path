"use client";

import { useState } from "react";
import { Bookmark, ChevronRight, SearchX, Sparkles } from "lucide-react";
import { questions, subjects, topics } from "@/data/index";
import { useProgress } from "@/hooks/use-progress";
import { PageHeader } from "@/components/design/PageHeader";
import { SearchInput } from "@/components/design/SearchInput";
import { FilterSelect } from "@/components/design/FilterSelect";
import { DifficultyBadge } from "@/components/design/badges";
import { Card } from "@/components/ui/card";
import Link from "next/link";

type QuestionType = "mcq" | "coding" | "output" | "short-answer" | "concept" | "assignment";
type Difficulty = "Easy" | "Medium" | "Hard";

export default function QuestionsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterSubject, setFilterSubject] = useState<string>("all");
  const [filterTopic, setFilterTopic] = useState<string>("all");
  const [filterDifficulty, setFilterDifficulty] = useState<Difficulty | "all">("all");
  const [filterType, setFilterType] = useState<QuestionType | "all">("all");
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<string>("difficulty");
  const progress = useProgress();

  const filteredQuestions = questions.filter((q: typeof questions[number]) => {
    const matchesSearch =
      q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.text.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSubject = filterSubject === "all" || q.subjectId === filterSubject;
    const matchesTopic = filterTopic === "all" || q.topicId === filterTopic;
    const matchesDifficulty = filterDifficulty === "all" || q.difficulty === filterDifficulty;
    const matchesType = filterType === "all" || q.type === filterType;

    const matchesBookmark = !bookmarkedOnly || progress.bookmarkedQuestions.includes(q.id);
    return matchesSearch && matchesSubject && matchesTopic && matchesDifficulty && matchesType && matchesBookmark;
  });

  const sortedQuestions = [...filteredQuestions].sort((a: typeof questions[number], b: typeof questions[number]) => {
    if (sortBy === "difficulty") {
      const diffOrder: Record<string, number> = { Easy: 0, Medium: 1, Hard: 2 };
      return diffOrder[a.difficulty] - diffOrder[b.difficulty];
    }
    if (sortBy === "subject") return a.subjectId.localeCompare(b.subjectId);
    if (sortBy === "topic") return a.topicId.localeCompare(b.topicId);
    return a.title.localeCompare(b.title);
  });

  const subjectTopics = filterSubject !== "all"
    ? (subjects.find((s: typeof subjects[number]) => s.id === filterSubject)?.topicIds ?? [])
      .map((id: string) => topics.find((t: typeof topics[number]) => t.id === id))
      .filter((t): t is typeof topics[number] => Boolean(t))
    : topics;

  const topicOptions = subjectTopics;

  return (
    <main className="flex-1 min-h-0">
      <div className="page-container">
        <PageHeader
          title="Practice questions"
          description={
            <>
              Build interview confidence with {questions.length} curated questions across every subject.
            </>
          }
          action={
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-1.5 rounded-xl border border-input bg-background px-4 py-2.5 text-sm font-medium shadow-sm transition-colors hover:bg-accent"
            >
              Go to Roadmap
            </Link>
          }
        />

        <section className="relative mb-6 overflow-hidden rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/[0.08] via-card to-card p-5 sm:p-7">
          <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-primary/[0.07] blur-2xl" />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div><span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"><Sparkles className="h-3.5 w-3.5" /> Practice library</span><h2 className="text-xl font-semibold tracking-tight">Find your next challenge</h2><p className="mt-1 text-sm text-muted-foreground">Narrow the list by subject, topic, level, or format.</p></div>
            <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-background/80 px-4 py-3 shadow-sm"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><Bookmark className="h-5 w-5" /></div><div><p className="text-lg font-semibold leading-none">{progress.bookmarkedQuestions.length}</p><p className="mt-1 text-xs text-muted-foreground">saved questions</p></div></div>
          </div>
        </section>

        <div className="mb-4 w-full max-w-xl">
          <SearchInput
            placeholder="Search questions by title or content..."
            value={searchQuery}
            onChange={(v) => setSearchQuery(v)}
          />
        </div>

        {/* Filters */}
        <div className="mb-5 rounded-2xl border border-border/70 bg-card p-3 shadow-sm sm:p-4">
        <div className="flex flex-wrap gap-2">
          <FilterSelect
            label="Subject"
            value={filterSubject}
            onChange={(v) => setFilterSubject(v)}
            options={[{ value: "all", label: "All Subjects" }, ...subjects.map((s) => ({ value: s.id, label: s.name }))]}
          />

          <FilterSelect
            label="Topic"
            value={filterTopic}
            onChange={(v) => setFilterTopic(v)}
            options={[{ value: "all", label: "All Topics" }, ...topicOptions.map((t: typeof topics[number]) => ({ value: t.id, label: t.name }))]}
            disabled={topicOptions.length === 0}
          />

          <FilterSelect
            label="Difficulty"
            value={filterDifficulty}
            onChange={(v) => setFilterDifficulty(v as Difficulty | "all")}
            options={[
              { value: "all", label: "All Levels" },
              { value: "Easy", label: "Easy" },
              { value: "Medium", label: "Medium" },
              { value: "Hard", label: "Hard" },
            ]}
          />

          <FilterSelect
            label="Type"
            value={filterType}
            onChange={(v) => setFilterType(v as QuestionType | "all")}
            options={[
              { value: "all", label: "All Types" },
              { value: "mcq", label: "MCQ" },
              { value: "coding", label: "Coding" },
              { value: "output", label: "Output" },
              { value: "short-answer", label: "Short Answer" },
              { value: "concept", label: "Concept" },
              { value: "assignment", label: "Assignment" },
            ]}
          />

          <label className="flex h-10 shrink-0 items-center gap-2 rounded-lg border border-input bg-background px-3 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={bookmarkedOnly}
              onChange={(e) => setBookmarkedOnly(e.target.checked)}
              className="rounded border-input text-primary focus:ring-ring"
            />
            Bookmarked only
          </label>
        </div>
        </div>

        {/* Results count */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">Showing <span className="font-semibold text-foreground">{sortedQuestions.length}</span> of {questions.length} questions</p>
          <FilterSelect className="sm:max-w-[200px]"
            label="Sort by"
            value={sortBy}
            onChange={(v) => setSortBy(v)}
            options={[
              { value: "difficulty", label: "Difficulty" },
              { value: "subject", label: "Subject" },
              { value: "topic", label: "Topic" },
              { value: "title", label: "Title" },
            ]}
          />
        </div>

        {/* Questions grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4">
          {sortedQuestions.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground"><SearchX className="h-5 w-5" /></div><p className="font-semibold">No questions found</p><p className="mt-1 text-sm text-muted-foreground">Try adjusting your search or filters.</p>
            </div>
          ) : (
            sortedQuestions.map((q: typeof questions[number]) => (
          <QuestionCard key={q.id} question={q} />
            ))
          )}
        </div>
      </div>
    </main>
  );
}

function QuestionCard({ question }: { question: { id: string; title: string; subjectId: string; topicId: string; type: string; difficulty: string; text: string; source?: string[]; needsReview?: boolean; practiceUrl?: string; practiceSite?: string } }) {
  const subject = subjects.find((s) => s.id === question.subjectId);
  const topic = topics.find((t: typeof topics[number]) => t.id === question.topicId);

  return (
    <Card className="flex min-h-[230px] flex-col rounded-2xl border-border/80 p-5 shadow-sm card-hover">
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold leading-snug">{question.title}</h3>
        <DifficultyBadge difficulty={question.difficulty} />
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3 mb-3">{question.text}</p>
      <div className="mt-3 flex flex-wrap gap-2 mb-auto">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary">
          <span className="capitalize">{question.type}</span>
        </span>
        {subject && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-muted text-muted-foreground">
            {subject.shortName}
          </span>
        )}
        {topic && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-muted text-muted-foreground">
            {topic.name}
          </span>
        )}
      </div>
      <div className="mt-auto pt-4 flex flex-wrap items-center gap-3 border-t border-border/70">
        <p className="text-[10px] text-muted-foreground">
          Sources: {question.source ? question.source.join(", ") : "—"}
        </p>
        {question.needsReview && (
          <span className="ml-auto inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
            Needs Review
          </span>
        )}
        <a
          href={question.practiceUrl ?? `https://www.google.com/search?q=${encodeURIComponent(`${question.title} coding practice LeetCode GeeksforGeeks`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-primary underline-offset-4 hover:underline transition-colors"
          aria-label={`Open ${question.title} on ${question.practiceSite ?? "a practice site"}`}
        >
          Open on {question.practiceSite ?? "practice site"} <ChevronRight className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </Card>
  );
}
