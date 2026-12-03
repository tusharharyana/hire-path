"use client";

import { useRouter, usePathname } from "next/navigation";
import { ArrowLeft, ExternalLink, CheckCircle2 } from "lucide-react";
import { topics, getTopicResources, subjectById } from "@/data/index";

export default function TopicPage() {
  const router = useRouter();
  const pathname = usePathname();

  // Extract subject and topic from pathname: /subjects/[subjectId]/[topicId]
  const parts = pathname.split("/").filter(Boolean);
  const subjectId = parts[parts.length - 2] || "";
  const topicId = parts[parts.length - 1] || "";

  const subject = subjectById[subjectId];
  const topic = topics.find((t) => t.id === topicId);

  if (!subject || !topic) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">Topic not found.</p>
      </div>
    );
  }

  const topicResources = getTopicResources(topicId).filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <div className="p-4 md:p-6">
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb + header */}
        <div className="mb-6 flex items-center gap-3">
          <button
            onClick={() => router.push(`/subjects/${subjectId}`)}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <div>
            <span className="text-xs font-medium text-primary">{subject.shortName}</span>
            <h1 className="text-2xl font-bold">{topic.name}</h1>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6 p-4 rounded-lg border border-border bg-card">
          <p className="text-muted-foreground">{topic.description}</p>
        </div>

        {/* Key Concepts */}
        <div className="mb-6">
          <h2 className="text-lg font-medium mb-3">Key Concepts</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {topic.concepts.map((c, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Examples */}
        {topic.examples && topic.examples.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-medium mb-3">Examples</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {topic.examples.map((ex, i) => (
                <li key={i} className="p-3 rounded bg-muted">
                  <code>{ex}</code>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Resources */}
        <div className="mb-6">
          <h2 className="text-lg font-medium mb-3">Learning Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topicResources.map((r) => (
              <a
                key={r.id}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded bg-muted hover:border-primary transition-colors block"
              >
                <div className="flex items-start gap-3">
                  <ExternalLink className="h-4 w-4 text-primary flex-shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-medium">{r.title}</h3>
                    <p className="text-xs text-muted-foreground">{r.website}</p>
                    <p className="text-xs text-muted-foreground line-clamp-2">{r.description}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}