"use client";

import Link from "next/link";
import { useState } from "react";
import { resources, subjects, topics } from "@/data/index";
import { PageHeader } from "@/components/design/PageHeader";
import { SearchInput } from "@/components/design/SearchInput";
import { FilterSelect } from "@/components/design/FilterSelect";
import { ResourceTypeBadge, ResourceDifficultyBadge, VerifiedBadge } from "@/components/design/badges";
import { Card } from "@/components/ui/card";
import { ExternalLink, BookOpen, Layers3, SearchX, Sparkles } from "lucide-react";

type ResourceType = "Article" | "Video" | "Interactive Tutorial" | "Practice";
type ResourceDifficulty = "Beginner" | "Intermediate" | "Advanced";

export default function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<ResourceType | "all">("all");
  const [filterDifficulty, setFilterDifficulty] = useState<ResourceDifficulty | "all">("all");

  // Flatten resources from all topics
  const flattenedResources: Array<{
    id: string;
    title: string;
    website: string;
    url: string;
    description: string;
    type: ResourceType;
    difficulty: ResourceDifficulty;
    verified: boolean;
    topicId: string;
  }> = [];

  for (const [topicId, topicResources] of Object.entries(resources)) {
    for (const r of topicResources) {
      flattenedResources.push({ ...r, topicId });
    }
  }

  // Apply filters
  const filteredResources = flattenedResources.filter((r) => {
    const matchesSearch =
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.website.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = filterType === "all" || r.type === filterType;
    const matchesDifficulty = filterDifficulty === "all" || r.difficulty === filterDifficulty;

    return matchesSearch && matchesType && matchesDifficulty;
  });

  const resourcesBySubject = subjects.map((subject) => {
    const subjectTopicIds = new Set(subject.topicIds);
    const subjectResources = filteredResources.filter((resource) =>
      subjectTopicIds.has(topics.find((topic) => topic.id === resource.topicId)?.id ?? "")
    );
    return { subject, resources: subjectResources };
  });

  return (
    <main className="flex-1 min-h-0">
      <div className="page-container">
        <PageHeader
          title="Learning resources"
          description={
            <>
              Browse useful guides, videos, and practice tools by learning domain.
            </>
          }
          action={
            <Link
              href="/subjects"
              className="inline-flex items-center gap-1.5 rounded-xl border border-input bg-background px-4 py-2.5 text-sm font-medium shadow-sm transition-colors hover:bg-accent"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Browse by Subject
            </Link>
          }
        />

        {/* About info */}
        <section className="relative mb-6 overflow-hidden rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/[0.08] via-card to-card p-5 sm:p-7">
          <div className="absolute -right-12 -top-16 h-52 w-52 rounded-full bg-primary/[0.07] blur-2xl" />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"><Sparkles className="h-3.5 w-3.5" /> Curated library</span><h2 className="text-xl font-semibold tracking-tight">Learn with resources that fit your level</h2><p className="mt-1 text-sm text-muted-foreground">Filter by format and difficulty to find your next guide or practice session.</p></div><div className="flex items-center gap-3 rounded-xl border border-border/70 bg-background/80 px-4 py-3 shadow-sm"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><Layers3 className="h-5 w-5" /></div><div><p className="text-lg font-semibold leading-none">{subjects.length}</p><p className="mt-1 text-xs text-muted-foreground">learning domains</p></div></div></div>
        </section>

        {/* Filters */}
        <div className="mb-5 rounded-2xl border border-border/70 bg-card p-3 shadow-sm sm:p-4">
        <div className="flex flex-wrap gap-2">
          <div className="w-full sm:min-w-[220px] sm:flex-[2]">
            <SearchInput
              placeholder="Search resources..."
              value={searchQuery}
              onChange={(v) => setSearchQuery(v)}
            />
          </div>
          <FilterSelect className="sm:max-w-[220px]"
            label="Type"
            value={filterType}
            onChange={(v) => setFilterType(v as "all" | ResourceType)}
            options={[
              { value: "all", label: "All Types" },
              { value: "Article", label: "Article" },
              { value: "Video", label: "Video" },
              { value: "Interactive Tutorial", label: "Interactive Tutorial" },
              { value: "Practice", label: "Practice" },
            ]}
          />
          <FilterSelect className="sm:max-w-[190px]"
            label="Level"
            value={filterDifficulty}
            onChange={(v) => setFilterDifficulty(v as "all" | ResourceDifficulty)}
            options={[
              { value: "all", label: "All Levels" },
              { value: "Beginner", label: "Beginner" },
              { value: "Intermediate", label: "Intermediate" },
              { value: "Advanced", label: "Advanced" },
            ]}
          />
        </div>
        </div>

        {/* Results count */}
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">Showing <span className="font-semibold text-foreground">{filteredResources.length}</span> of {flattenedResources.length} resources across {subjects.length} domains</p>
        </div>

        <div className="space-y-9">
          {filteredResources.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground"><SearchX className="h-5 w-5" /></div><p className="font-semibold">No resources found</p><p className="mt-1 text-sm text-muted-foreground">Try a different search or filter.</p>
            </div>
          ) : resourcesBySubject.map(({ subject, resources: subjectResources }) => (
            <section key={subject.id} id={`domain-${subject.id}`} className="scroll-mt-6">
              <div className="mb-4 flex flex-col gap-3 border-b border-border/70 pb-4 sm:flex-row sm:items-end sm:justify-between">
                <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{subject.shortName}</p><h2 className="mt-1 text-xl font-semibold tracking-tight">{subject.name}</h2><p className="mt-1 max-w-2xl text-sm text-muted-foreground">{subject.description}</p></div>
                <span className="w-fit shrink-0 rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">{subjectResources.length} {subjectResources.length === 1 ? "resource" : "resources"}</span>
              </div>
              {subjectResources.length ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">{subjectResources.map((resource) => <ResourceCard key={resource.id} resource={resource} />)}</div>
              ) : (
                <div className="rounded-2xl border border-dashed border-border/80 bg-card/60 px-5 py-6 text-sm text-muted-foreground">No resources match the current filters in this domain.</div>
              )}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

function ResourceCard({
  resource,
}: {
  resource: {
    id: string;
    title: string;
    website: string;
    url: string;
    description: string;
    type: string;
    difficulty: string;
    verified: boolean;
  };
}) {
  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <Card className="h-full min-h-[180px] rounded-2xl border-border/80 p-5 shadow-sm card-hover">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
            <ExternalLink className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-sm leading-snug">{resource.title}</h3>
            <p className="text-xs text-muted-foreground">{resource.website}</p>
            <p className="text-sm leading-relaxed text-muted-foreground mt-2 line-clamp-3">{resource.description}</p>
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              <ResourceTypeBadge type={resource.type} />
              <ResourceDifficultyBadge difficulty={resource.difficulty} />
              <VerifiedBadge verified={resource.verified} />
            </div>
          </div>
        </div>
      </Card>
    </a>
  );
}
