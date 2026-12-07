export const dynamic = "force-dynamic";

import Link from "next/link";
import { findTopicById, findTopicBySlug, findUnitById, findDomainById, getTopicContentByTopicId } from "@/lib/hr/queries";
import { idMap } from "@/lib/hr/topic-id-map";
import TopicContentRenderer from "@/components/hr/reader/TopicContentRenderer";
import { BreadcrumbItem, BreadcrumbSeparator } from "@/components/design/PageHeader";

interface Params {
  topicId: string;
}

export default async function TopicPage({ params }: { params: Promise<Params> }) {
  const { topicId } = await params;
  let topic = idMap[topicId] ? await findTopicById(Number(idMap[topicId])) : undefined;
  if (!topic) {
    // Fall back to slug lookup (manually created topics are not in the id map).
    topic = await findTopicBySlug(topicId);
  }
  if (!topic) {
    return (
      <div className="page-container">
        <h1 className="text-lg font-semibold">Topic not found</h1>
        <p className="mt-1 text-sm text-muted-foreground">Unknown topic id.</p>
        <Link href="/hackerrank-preparation" className="mt-4 inline-flex text-sm text-primary underline">
          ← Back to HackerRank Preparation
        </Link>
      </div>
    );
  }
  const unit = await findUnitById(topic.unitId);
  if (!unit) {
    return (
      <div className="page-container">
        <h1 className="text-lg font-semibold">Topic not found</h1>
        <p className="mt-1 text-sm text-muted-foreground">Unit not found.</p>
      </div>
    );
  }
  const domain = await findDomainById(unit.domainId);
  if (!domain) {
    return (
      <div className="page-container">
        <h1 className="text-lg font-semibold">Topic not found</h1>
        <p className="mt-1 text-sm text-muted-foreground">Domain not found.</p>
      </div>
    );
  }
  const content = await getTopicContentByTopicId(topic.id);

  return (
    <div className="page-container">
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <BreadcrumbItem href="/">Home</BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem href="/hackerrank-preparation">HackerRank Preparation</BreadcrumbItem>
        <BreadcrumbSeparator />
        {domain && <BreadcrumbItem href={`/hackerrank-preparation/domain/${domain.slug}`}>{domain.name}</BreadcrumbItem>}
        <BreadcrumbSeparator />
        <BreadcrumbItem isActive>{topic.title}</BreadcrumbItem>
      </nav>

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">{topic.title}</h1>
        {topic.description && <p className="mt-1 text-sm text-muted-foreground">{topic.description}</p>}
      </div>

      {/* Read-only topic content */}
      {content && content.contentJson ? (
        <TopicContentRenderer content={content.contentJson} />
      ) : (
        <p className="text-sm text-muted-foreground">No content saved for this topic yet.</p>
      )}
    </div>
  );
}
