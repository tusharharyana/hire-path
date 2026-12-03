"use client";

import Link from "next/link";
import { useState, KeyboardEvent } from "react";
import { Search, LayoutDashboard, ArrowLeft } from "lucide-react";
import { subjects, subjectById, topics } from "@/data/index";
import type { Topic } from "@/types";

export default function SubjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<"all" | "dsa" | "dbms" | "sd" | "fs" | "oscn" | "cloud" | "ai">("all");

  const filteredSubjects = subjects.filter((subject) => {
    const matchesSearch =
      subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subject.shortName.toLowerCase().includes(searchQuery.toLowerCase());
    if (filterType !== "all") return matchesSearch && subject.id === filterType;
    return matchesSearch;
  });

  const getSubjectTopics = (subjectId: string) => {
    const topicIds = subjectById[subjectId]?.topicIds || [];
    return topicIds
      .map((id: string) => topics.find((t: Topic) => t.id === id))
      .filter((t): t is Topic => Boolean(t));
  };

  return (
    <main className="flex-1 bg-background min-h-screen py-4 md:py-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-6 flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center">
            <LayoutDashboard className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Subjects</h1>
            <p className="text-muted-foreground text-sm">7 technical domains</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="text"
            placeholder="Search subjects or topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary text-sm"
          />
        </div>

        {/* Subject Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSubjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} onClick={() => setSelectedSubjectId(subject.id)} />
          ))}
        </div>

        {selectedSubjectId ? (
          <div className="mt-8 bg-card p-6 rounded-lg border border-border shadow-sm">
            <button
              onClick={() => setSelectedSubjectId(null)}
              className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Subjects
            </button>
            <SubjectDetail subjectId={selectedSubjectId} getSubjectTopics={getSubjectTopics} />
          </div>
        ) : null}
      </div>
    </main>
  );
}

/* ----- Components ----- */

function SubjectCard({ subject, onClick }: { subject: { id: string; name: string; shortName: string; color: string; description: string }; onClick: () => void }) {
  return (
    <div
      className={`group p-4 rounded-lg border border-border bg-card hover:border-primary transition-all cursor-pointer`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e: KeyboardEvent) => {
        if (e.key === "Enter") onClick();
      }}
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium text-white border border-white/30"
             style={{ backgroundColor: getSubjectColor(subject.color) }}>
          {subject.shortName}
        </div>
        <div>
          <h3 className="font-medium">{subject.name}</h3>
          <p className="text-xs text-muted-foreground">{subject.shortName}</p>
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{subject.description}</p>
        </div>
      </div>
    </div>
  );
}

function SubjectDetail({ subjectId, getSubjectTopics }: { subjectId: string; getSubjectTopics: (id: string) => Topic[] }) {
  const subject = getSubjectById(subjectId);
  const subjectTopics = getSubjectTopics(subjectId);

  if (!subject) return null;

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">{subject.name}</h2>
      <p className="text-muted-foreground mb-6">{subject.description}</p>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse border border-border">
          <thead>
            <tr className="bg-muted border-b border-border">
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Topic</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Description</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground text-center">Questions</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground text-center">Difficulty</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {subjectTopics.map((topic) => (
              <tr key={topic.id} className="hover:bg-muted/50 transition-colors">
                <td className="p-3 text-sm font-medium">{topic.name}</td>
                <td className="p-3 text-sm text-muted-foreground line-clamp-2">{topic.description}</td>
                <td className="p-3 text-sm text-center">{topic.questionIds.length}</td>
                <td className="p-3 text-sm text-center">
                  <Badge difficulty={topic.difficulty || "Medium"} />
                </td>
                <td className="p-3 text-sm text-center">
                  <Link
                    href={`/subjects/${subject.id}/${topic.id}`}
                    className="text-xs text-primary underline hover:text-primary/80"
                  >
                    View Topic
                  </Link>
                </td>
              </tr>
            ))}
            {subjectTopics.length === 0 && (
              <tr>
                <td colSpan={5} className="p-4 text-center text-muted-foreground text-sm">No topics found for this subject</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Badge({ difficulty }: { difficulty: string }) {
  const bgColors: Record<string, string> = {
    Easy: "bg-green-100 text-green-800",
    Medium: "bg-yellow-100 text-yellow-800",
    Hard: "bg-red-100 text-red-800",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${bgColors[difficulty] || bgColors["Medium"]}`}>
      {difficulty}
    </span>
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