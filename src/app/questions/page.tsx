"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { questions, subjects, topics } from "@/data/index";
import { PageHeader } from "@/components/design/PageHeader";
import { SearchInput } from "@/components/design/SearchInput";
import { FilterSelect } from "@/components/design/FilterSelect";
import { DifficultyBadge } from "@/components/design/badges";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Star, ChevronRight } from "lucide-react";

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

  const filteredQuestions = questions.filter((q: typeof questions[number]) => {
    const matchesSearch =
      q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.text.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSubject = filterSubject === "all" || q.subjectId === filterSubject;
    const matchesTopic = filterTopic === "all" || q.topicId === filterTopic;
    const matchesDifficulty = filterDifficulty === "all" || q.difficulty === filterDifficulty;
    const matchesType = filterType === "all" || q.type === filterType;

    return matchesSearch && matchesSubject && matchesTopic && matchesDifficulty && matchesType;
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
          title="Practice Questions"
          description={
            <>
              {questions.length} questions across all subjects. Filter by subject, topic, difficulty, and type.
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
            placeholder="Search questions by title or content..."
            value={searchQuery}
            onChange={(v) => setSearchQuery(v)}
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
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

          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={bookmarkedOnly}
              onChange={(e) => setBookmarkedOnly(e.target.checked)}
              className="rounded border-input text-primary focus:ring-ring"
            />
            Bookmarked only
          </label>
        </div>

        {/* Results count */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{sortedQuestions.length} question(s) found</p>
          <FilterSelect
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {sortedQuestions.length === 0 ? (
            <div className="col-span-3 p-12 text-center text-muted-foreground">
              <p>No questions match your filters.</p>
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

function QuestionCard({ question }: { question: { id: string; title: string; subjectId: string; topicId: string; type: string; difficulty: string; text: string; source?: string[]; needsReview?: boolean } }) {
  const subject = subjects.find((s) => s.id === question.subjectId);
  const topic = topics.find((t: typeof topics[number]) => t.id === question.topicId);

  return (
    <Card className="p-4 card-hover">
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold leading-snug">{question.title}</h3>
        <DifficultyBadge difficulty={question.difficulty} />
      </div>
      <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{question.text}</p>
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
      <div className="mt-auto pt-3 flex items-center gap-3">
        <p className="text-[10px] text-muted-foreground">
          Sources: {question.source ? question.source.join(", ") : "—"}
        </p>
        {question.needsReview && (
          <span className="ml-auto inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
            Needs Review
          </span>
        )}
        <Link
          href={`/questions`}
          className="inline-flex items-center gap-1 text-xs font-medium text-primary underline-offset-4 hover:underline transition-colors"
        >
          Open question <ChevronRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}