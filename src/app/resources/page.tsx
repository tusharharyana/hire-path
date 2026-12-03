"use client";

import Link from "next/link";
import { useState } from "react";
import { resources } from "@/data/index";
import { PageHeader } from "@/components/design/PageHeader";
import { SearchInput } from "@/components/design/SearchInput";
import { FilterSelect } from "@/components/design/FilterSelect";
import { ResourceTypeBadge, ResourceDifficultyBadge, VerifiedBadge } from "@/components/design/badges";
import { Card } from "@/components/ui/card";
import { ExternalLink, BookOpen } from "lucide-react";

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

  return (
    <main className="flex-1 min-h-0">
      <div className="page-container">
        <PageHeader
          title="Learning Resources"
          description={
            <>
              Verified links to tutorials, videos, and practice platforms organized by topic and type.
            </>
          }
          action={
            <Link
              href="/subjects"
              className="inline-flex items-center gap-1.5 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Browse by Subject
            </Link>
          }
        />

        {/* About info */}
        <Card className="p-4 mb-6 border-primary/20 bg-primary/5">
          <h3 className="text-sm font-semibold mb-1">About Learning Resources</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Resources are connected to individual topics across all 7 subjects. External links open in a new tab.
            Verified resources point to topic-specific pages where available. Unverified links are marked for manual review.
          </p>
        </Card>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          <div className="flex-1 min-w-[200px] max-w-md">
            <SearchInput
              placeholder="Search resources..."
              value={searchQuery}
              onChange={(v) => setSearchQuery(v)}
            />
          </div>
          <FilterSelect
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
          <FilterSelect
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

        {/* Results count */}
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">{filteredResources.length} resource(s) available</p>
        </div>

        {/* Resources grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredResources.length === 0 ? (
            <div className="col-span-3 p-12 text-center text-muted-foreground">
              <p>No resources match your filters.</p>
            </div>
          ) : (
            filteredResources.map((r) => (
              <ResourceCard key={r.id} resource={r} />
            ))
          )}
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
      <Card className="p-4 card-hover">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
            <ExternalLink className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-sm">{resource.title}</h3>
            <p className="text-xs text-muted-foreground">{resource.website}</p>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{resource.description}</p>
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