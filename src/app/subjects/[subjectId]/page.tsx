"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpen, ExternalLink, CheckCircle2, Star } from "lucide-react";
import { subjectById, topics, getTopicResources } from "@/data/index";
import type { Topic } from "@/types";

export default function SubjectDetailPage() {
  const params = useParams<{ subjectId: string }>();
  const subjectId = params?.subjectId ?? "";

  const subject = subjectById[subjectId];
  const subjectTopics = subject
    ? subject.topicIds
        .map((id) => topics.find((t) => t.id === id))
        .filter((t): t is Topic => Boolean(t))
    : [];

  if (!subject) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">Subject not found.</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/subjects" className="hover:text-primary transition-colors">
            Subjects
          </Link>
          <span> / </span>
          <span className="text-primary">{subject.name}</span>
        </nav>

        {/* Header */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <span className="text-xs font-medium text-primary">{subject.shortName}</span>
            <h1 className="text-2xl font-bold">{subject.name}</h1>
            <p className="text-muted-foreground text-sm mt-1">{subject.description}</p>
          </div>
        </div>

        {/* Topics - Full Detail Cards */}
        <div className="space-y-6">
          {subjectTopics.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              No topics found for this subject.
            </div>
          ) : (
            subjectTopics.map((topic) => {
              const topicResources = getTopicResources(topic.id).filter(
                (r): r is NonNullable<typeof r> => Boolean(r)
              );

              return (
                <div
                  key={topic.id}
                  className="p-6 rounded-lg border border-border bg-card"
                >
                  {/* Topic Header */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-lg font-bold">{topic.name}</h2>
                      <p className="text-sm text-muted-foreground">{topic.description}</p>
                    </div>
                    <Badge difficulty={topic.difficulty || "Medium"} />
                  </div>

                  {/* Concepts */}
                  <div className="mb-4">
                    <h3 className="text-sm font-medium mb-2">What to Prepare</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {topic.concepts.map((concept, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{concept}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Examples */}
                  {topic.examples && topic.examples.length > 0 && (
                    <div className="mb-4">
                      <h3 className="text-sm font-medium mb-2">Practice Examples</h3>
                      <ul className="space-y-1.5">
                        {topic.examples.map((example, i) => (
                          <li key={i} className="p-2 rounded bg-muted text-sm">
                            <code>{example}</code>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Learning Resources */}
                  <div className="mb-4">
                    <h3 className="text-sm font-medium mb-2">Learning Resources</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {topicResources.length > 0 ? (
                        topicResources.map((r) => (
                          <a
                            key={r.id}
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded bg-muted hover:bg-muted/80 transition-colors flex items-start gap-2"
                          >
                            <ExternalLink className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                            <div className="min-w-0">
                              <div className="text-sm font-medium truncate">{r.title}</div>
                              <div className="text-xs text-muted-foreground">
                                {r.website} · {r.type}
                              </div>
                            </div>
                          </a>
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground col-span-2">
                          No learning resources available yet.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Related Questions + View Topic Link */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                      <span className="text-xs text-muted-foreground">
                        {topic.questionIds.length} practice question(s)
                      </span>
                    </div>
                    <Link
                      href={`/subjects/${subject.id}/${topic.id}`}
                      className="text-xs text-primary underline hover:text-primary/80"
                    >
                      View Topic Details →
                    </Link>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Back button */}
        <div className="mt-8">
          <Link
            href="/subjects"
            className="inline-flex items-center gap-2 text-sm text-primary underline hover:text-primary/80"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Subjects
          </Link>
        </div>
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