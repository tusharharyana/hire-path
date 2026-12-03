"use client";

import { useState } from "react";
import { Search, Filter, ExternalLink } from "lucide-react";
import { resources } from "@/data/index";

type ResourceType = "Article" | "Video" | "Interactive Tutorial" | "Practice";
type ResourceDifficulty = "Beginner" | "Intermediate" | "Advanced";

export default function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTopic, setFilterTopic] = useState<string>("all");
  const [filterType, setFilterType] = useState<ResourceType | "all">("all");
  const [filterDifficulty, setFilterDifficulty] = useState<ResourceDifficulty | "all">("all");

  // Build flat list of all resources with their topic info
  const allResources: Array<{
    id: string;
    title: string;
    website: string;
    url: string;
    description: string;
    type: ResourceType;
    difficulty: ResourceDifficulty;
    verified: boolean;
    topicName: string;
    topicId: string;
  }> = [];

  // Since we import resources record from data/index, let's build a flat list
  // We need topic names - but resources.ts is keyed by topicId
  // For simplicity, we'll show resources as-is with topic inferred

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
    <main className="p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center">
            <ExternalLink className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Learning Resources</h1>
            <p className="text-muted-foreground text-sm">
              Verified links to tutorials, videos, and practice platforms
            </p>
          </div>
        </div>

        <div className="mb-6 p-4 rounded-lg border border-border bg-muted/50">
          <h3 className="text-sm font-medium mb-2">About Learning Resources</h3>
          <p className="text-xs text-muted-foreground line-clamp-3">
            Resources are connected to individual topics across all 7 subjects. External links open in a new tab.
            Verified resources point to topic-specific pages where available. Unverified links are marked and provided for manual review.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          <input
            type="text"
            placeholder="Search resources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-4 pr-10 py-2 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary w-64"
          />
          <div className="relative">
            <SelectFilter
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
          </div>
          <div className="relative">
            <SelectFilter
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
          <p className="text-sm text-muted-foreground">
            {filteredResources.length} resource(s) available
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredResources.length === 0 ? (
            <div className="col-span-3 p-8 text-center text-muted-foreground">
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

/* ----- Components ----- */

function SelectFilter({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="py-2 px-3 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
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
  const typeLabels: Record<string, string> = {
    Article: "Article",
    Video: "Video",
    "Interactive Tutorial": "Interactive",
    Practice: "Practice",
  };

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group p-4 rounded-lg border border-border bg-card hover:border-primary transition-colors block"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
          <ExternalLink className="h-5 w-5 text-primary group-hover:text-white" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h3 className="font-medium text-sm">{resource.title}</h3>
          <p className="text-xs text-muted-foreground">{resource.website}</p>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{resource.description}</p>
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700">
              {typeLabels[resource.type] || resource.type}
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700">
              {resource.difficulty}
            </span>
            {resource.verified && (
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                Verified
              </span>
            )}
          </div>
        </div>
      </div>
    </a>
  );
}