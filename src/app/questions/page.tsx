"use client";

import { useState } from "react";
import { Search, Filter, HelpCircle, Code, ClipboardList, Star, BookOpen, ExternalLink } from "lucide-react";
import { questions, subjects, topics } from "@/data/index";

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
    <main className="p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Practice Questions</h1>
          <p className="text-muted-foreground text-sm">
            {questions.length} questions across all subjects. Filter and practice.
          </p>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="text"
            placeholder="Search questions by title or content..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <SelectFilter
            label="Subject"
            value={filterSubject}
            onChange={(v) => setFilterSubject(v)}
            options={[{ value: "all", label: "All" }, ...subjects.map((s) => ({ value: s.id, label: s.name }))]}
          />

          <SelectFilter
            label="Topic"
            value={filterTopic}
            onChange={(v) => setFilterTopic(v)}
            options={[{ value: "all", label: "All" }, ...topicOptions.map((t: typeof topics[number]) => ({ value: t.id, label: t.name }))]}
            disabled={topicOptions.length === 0}
          />

          <SelectFilter
            label="Difficulty"
            value={filterDifficulty}
            onChange={(v) => setFilterDifficulty(v as Difficulty | "all")}
            options={[
              { value: "all", label: "All" },
              { value: "Easy", label: "Easy" },
              { value: "Medium", label: "Medium" },
              { value: "Hard", label: "Hard" },
            ]}
          />

          <SelectFilter
            label="Type"
            value={filterType}
            onChange={(v) => setFilterType(v as QuestionType | "all")}
            options={[
              { value: "all", label: "All" },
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
              className="rounded border-border text-primary focus:ring-primary"
            />
            Bookmarked only
          </label>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {sortedQuestions.length} question(s) found
          </p>
          <SelectFilter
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

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-border">
            <thead>
              <tr className="bg-muted border-b border-border">
                <th className="p-3 text-left text-xs font-medium text-muted-foreground w-10"></th>
                <th className="p-3 text-left text-xs font-medium text-muted-foreground">Question</th>
                <th className="p-3 text-left text-xs font-medium text-muted-foreground text-center w-24">Subject</th>
                <th className="p-3 text-left text-xs font-medium text-muted-foreground text-center w-24">Difficulty</th>
                <th className="p-3 text-left text-xs font-medium text-muted-foreground text-center w-24">Type</th>
                <th className="p-3 text-left text-xs font-medium text-muted-foreground text-center w-24">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {sortedQuestions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-muted-foreground">
                    No questions match your filters.
                  </td>
                </tr>
              ) : (
                sortedQuestions.map((q: typeof questions[number]) => (
                  <QuestionRow key={q.id} question={q} />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}

function SelectFilter({
  label,
  value,
  onChange,
  options,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: Array<{ value: string; label: string }>;
  disabled?: boolean;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className="py-2 px-3 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed bg-background"
    >
      {options.map((opt: { value: string; label: string }) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

function QuestionRow({
  question,
}: {
  question: {
    id: string;
    title: string;
    subjectId: string;
    topicId: string;
    type: string;
    difficulty: string;
    text: string;
    source?: string[];
    needsReview?: boolean;
  };
}) {
  const subject = subjects.find((s) => s.id === question.subjectId);
  const topic = topics.find((t: typeof topics[number]) => t.id === question.topicId);

  return (
    <tr className="hover:bg-muted/50 transition-colors">
      <td className="p-3 text-center">
        {question.needsReview && (
          <HelpCircle className="h-4 w-4 text-yellow-500 mx-auto" />
        )}
      </td>
      <td className="p-3">
        <div className="font-medium">{question.title}</div>
        <div className="text-xs text-muted-foreground line-clamp-1 mt-1">{question.text}</div>
        {question.source && question.source.length > 0 && (
          <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
            {question.source.map((s, i) => (
              <span key={i} className="px-1 py-0.5 bg-muted rounded">{s}</span>
            ))}
          </div>
        )}
      </td>
      <td className="p-3 text-center text-sm">
        {subject?.shortName || question.subjectId}
      </td>
      <td className="p-3 text-center">
        <DifficultyBadge difficulty={question.difficulty} />
      </td>
      <td className="p-3 text-center">
        <TypeBadge type={question.type} />
      </td>
      <td className="p-3 text-center">
        <div className="flex items-center justify-center gap-1">
          <button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-primary" aria-label="Bookmark">
            <Star className="h-4 w-4" />
          </button>
          <button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-green-600" aria-label="Mark solved">
            <ClipboardList className="h-4 w-4" />
          </button>
        </div>
      </td>
    </tr>
  );
}

function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const styles: Record<string, string> = {
    Easy: "bg-green-100 text-green-800",
    Medium: "bg-yellow-100 text-yellow-800",
    Hard: "bg-red-100 text-red-800",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${styles[difficulty] || styles.Medium}`}>
      {difficulty}
    </span>
  );
}

function TypeBadge({ type }: { type: string }) {
  const icons: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
    mcq: HelpCircle,
    coding: Code,
    output: ClipboardList,
    "short-answer": BookOpen,
    concept: Star,
    assignment: HelpCircle,
  };
  const Icon = icons[type] || HelpCircle;
  const labels: Record<string, string> = {
    mcq: "MCQ",
    coding: "Coding",
    output: "Output",
    "short-answer": "Short Ans",
    concept: "Concept",
    assignment: "Assignment",
  };
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-primary/10 text-primary">
      <Icon className="h-3 w-3" />
      {labels[type] || type}
    </span>
  );
}