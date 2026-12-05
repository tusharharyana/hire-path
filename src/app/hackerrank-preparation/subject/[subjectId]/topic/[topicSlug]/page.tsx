"use client";

import { usePathname } from "next/navigation";
import { useMemo } from "react";
import Link from "next/link";
import { BookOpen, ExternalLink, ChevronLeft, Clock3, ListChecks, Sparkles } from "lucide-react";
import { allLessons } from "@/data/topic-lessons";
import type { TopicLesson } from "@/data/topic-lessons";
import { PageHeader, BreadcrumbItem, BreadcrumbSeparator } from "@/components/design/PageHeader";
import { Card } from "@/components/ui/card";
import { hackerRankSubjectById } from "@/data/hackerrank-syllabus";
import { ContentBlocks } from "@/components/topic-lesson-content";
import { CodeBlock } from "@/components/code-block";
import { useTopicContent } from "@/hooks/use-topic-content";
import { resolveAiTopicIdentity } from "@/lib/topic-content-config";

// Section wrapper with divider
function Section({ title, number, children }: { title: string; number: string; children: React.ReactNode }) {
  return (
    <section id={`lesson-section-${number}`} className="scroll-mt-24 mb-7">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xs font-bold text-primary">{number}</span>
        <h2 className="text-lg font-semibold tracking-tight text-foreground md:text-xl">{title.replace(/^\d+\.\s*/, "")}</h2>
      </div>
      <Card className="rounded-2xl border-border/70 bg-card p-5 shadow-sm md:p-7">
        <div className="max-w-3xl">
          {children}
        </div>
      </Card>
    </section>
  );
}

// Renders the "In this lesson" navigation and the seven lesson sections
// from a TopicLesson (static or AI-generated).
function LessonContent({ lesson }: { lesson: TopicLesson }) {
  return (
    <>
      <nav aria-label="Lesson contents" className="mb-8 rounded-2xl border border-border/70 bg-muted/20 p-4 md:p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">In this lesson</p>
        <div className="flex flex-wrap gap-2">
          {[lesson.sections.introduction, lesson.sections.basicConcepts, lesson.sections.scopeCoreConcepts, lesson.sections.detailedExplanation, lesson.sections.outputUnderstanding, lesson.sections.mcqPreparation].map((section, index) => (
            <a key={section.title} href={`#lesson-section-${index + 1}`} className="rounded-lg border border-border/70 bg-background px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary">
              {String(index + 1).padStart(2, "0")} · {section.title.replace(/^\d+\.\s*/, "")}
            </a>
          ))}
          <a href="#lesson-section-05" className="rounded-lg border border-border/70 bg-background px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary">
            05 · {lesson.sections.codeExamples.title.replace(/^\d+\.\s*/, "")}
          </a>
        </div>
      </nav>

      {/* 1. Introduction */}
      <Section number="01" title={lesson.sections.introduction.title}>
        <ContentBlocks paragraphs={lesson.sections.introduction.paragraphs} />
      </Section>

      {/* 2. Basic Concepts */}
      <Section number="02" title={lesson.sections.basicConcepts.title}>
        <ContentBlocks paragraphs={lesson.sections.basicConcepts.paragraphs} />
      </Section>

      {/* 3. Scope / Core Concepts */}
      <Section number="03" title={lesson.sections.scopeCoreConcepts.title}>
        <ContentBlocks paragraphs={lesson.sections.scopeCoreConcepts.paragraphs} />
      </Section>

      {/* 4. Detailed Explanation */}
      <Section number="04" title={lesson.sections.detailedExplanation.title}>
        <ContentBlocks paragraphs={lesson.sections.detailedExplanation.paragraphs} />
      </Section>

      {/* 5. Code Examples */}
      <Section number="05" title={lesson.sections.codeExamples.title}>
        {lesson.sections.codeExamples.items.map((example) => (
          <div key={example.language} className="mb-7 last:mb-0">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" />{example.title}
            </div>
            <CodeBlock language={example.language} code={example.code} />
          </div>
        ))}
      </Section>

      {/* 6. Output Understanding */}
      <Section number="06" title={lesson.sections.outputUnderstanding.title}>
        <ContentBlocks paragraphs={lesson.sections.outputUnderstanding.paragraphs} />
      </Section>

      {/* 7. MCQ Preparation Notes */}
      <Section number="07" title={lesson.sections.mcqPreparation.title}>
        <ContentBlocks paragraphs={lesson.sections.mcqPreparation.paragraphs} />
      </Section>
    </>
  );
}

export default function TopicLearningPage() {
  const pathname = usePathname();

  // Extract subject and topic slug from pathname: /hackerrank-preparation/subject/[subjectId]/topic/[topicSlug]
  const parts = pathname.split("/").filter(Boolean);
  const subjectIdx = parts.indexOf("subject");
  const topicIdx = parts.indexOf("topic");
  const subjectId = subjectIdx !== -1 ? parts[subjectIdx + 1] : "";
  const topicSlug = topicIdx !== -1 ? parts[topicIdx + 1] : "";

  // Find the lesson by slug across all lessons
  const lesson = allLessons.find((l) => l.slug === topicSlug) ?? null;

  const subject = hackerRankSubjectById[subjectId] ?? null;

  // AI-generated content is enabled only for specific topics (currently Big O Notation).
  // The identity is memoized so the loading effect does not re-run on every render.
  const identity = useMemo(() => {
    if (!subjectId || !topicSlug) return null;
    return resolveAiTopicIdentity({ subjectId, unitId: null, topicSlug });
  }, [subjectId, topicSlug]);

  const contentState = useTopicContent(identity);

  if (!subject) {
    return (
      <div className="page-container mx-auto max-w-6xl">
        <PageHeader
          title="Not found"
          description="Subject not found."
          action={
            <Link href="/hackerrank-preparation" className="text-primary underline">
              ← Back to HackerRank Preparation
            </Link>
          }
        />
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="page-container">
        <PageHeader
          title="Topic not found"
          description="This topic could not be found."
          action={
            <Link
              href={`/hackerrank-preparation/subject/${subjectId}`}
              className="text-primary underline"
            >
              ← Back to {subject.shortName}
            </Link>
          }
        />
      </div>
    );
  }

  // Prefer the AI-generated content when it is available.
  const displayLesson: TopicLesson =
    contentState.status === "ready" && contentState.content ? contentState.content : lesson;

  // Find the topic within the subject to get its learning resources
  let topicData: { learningResources: { id: string; title: string; url: string }[] } | null = null;
  for (const unit of subject.units) {
    for (const topic of unit.topics) {
      if (topic.id === displayLesson.topicId) {
        topicData = topic;
        break;
      }
    }
  }

  return (
    <main className="flex-1 min-h-0">
      <div className="page-container">
        {/* Breadcrumb */}
        <nav className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground" aria-label="Breadcrumb">
          <BreadcrumbItem href="/">Home</BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem href="/hackerrank-preparation">HackerRank Preparation</BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem href={`/hackerrank-preparation/subject/${subjectId}`}>
            {subject.shortName}
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem isActive>{displayLesson.title}</BreadcrumbItem>
        </nav>

        {/* Header section */}
        <section className="relative mb-8 overflow-hidden rounded-3xl border border-primary/15 bg-gradient-to-br from-primary/[0.08] via-card to-card p-6 shadow-sm md:p-9">
          <div className="absolute -right-14 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-1 w-28 rounded-r-full bg-primary/70" />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background/70 px-3 py-1.5 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" /> HackerRank learning path
              </div>
              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{displayLesson.title}</h1>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">{displayLesson.section}</p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/70 px-3 py-1.5"><Clock3 className="h-3.5 w-3.5" /> 12 min read</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/70 px-3 py-1.5"><ListChecks className="h-3.5 w-3.5" /> 7 lesson sections</span>
              </div>
            </div>
            <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-primary/15 bg-background/70 text-primary shadow-sm sm:flex">
              <BookOpen className="h-9 w-9" />
            </div>
          </div>
        </section>

        {/* Lesson content: for AI-enabled topics show loading / error states
            until the centrally stored content is available. */}
        {identity ? (
          contentState.status === "loading" ? (
            <div className="mb-8 flex items-center gap-3 rounded-2xl border border-border/70 bg-card p-6 text-sm text-muted-foreground">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
              Loading lesson content…
            </div>
          ) : contentState.status === "error" ? (
            <div className="mb-8 rounded-2xl border border-destructive/30 bg-card p-6">
              <p className="text-sm font-semibold text-foreground">We couldn&apos;t load the lesson content.</p>
              <p className="mt-1 text-sm text-muted-foreground">{contentState.error}</p>
              <button
                type="button"
                onClick={contentState.retry}
                className="mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-primary bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-colors"
              >
                Retry
              </button>
            </div>
          ) : (
            <LessonContent lesson={displayLesson} />
          )
        ) : (
          <LessonContent lesson={displayLesson} />
        )}

        {/* Learn & Practise resources from the parent topic */}
        {topicData && topicData.learningResources.length > 0 && (
          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              Learn &amp; Practise
            </h2>
            <Card className="p-6 rounded-xl border border-border/80 bg-card">
              <div className="space-y-2">
                {topicData.learningResources.map((resource) => (
                  <Link
                    key={resource.id}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                    <span>{resource.title}</span>
                  </Link>
                ))}
              </div>
            </Card>
          </section>
        )}

        {/* Navigation: Back to subject */}
        <section className="pt-8 border-t border-border/60">
          <Link
            href={`/hackerrank-preparation/subject/${subjectId}`}
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-primary bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Back to {subject.shortName}
          </Link>
        </section>
      </div>
    </main>
  );
}
