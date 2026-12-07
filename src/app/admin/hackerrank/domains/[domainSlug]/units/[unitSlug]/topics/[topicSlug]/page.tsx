export const dynamic = "force-dynamic";

import { requireAdmin } from "@/lib/auth/require-admin";
import { findDomainBySlug, findTopicBySlug, findUnitBySlug, getTopicContentByTopicId } from "@/lib/hr/queries";
import TopicEditor from "@/components/admin/hr/TopicEditor";

export default async function AdminTopicDetailPage({
  params,
}: {
  params: Promise<{ domainSlug: string; unitSlug: string; topicSlug: string }>;
}) {
  await requireAdmin();
  const { domainSlug, unitSlug, topicSlug } = await params;
  const domain = await findDomainBySlug(domainSlug);
  if (!domain) {
    return <p className="text-sm text-muted-foreground">Domain not found.</p>;
  }
  const unit = await findUnitBySlug(unitSlug);
  if (!unit || unit.domainId !== domain.id) {
    return <p className="text-sm text-muted-foreground">Unit not found.</p>;
  }
  const topic = await findTopicBySlug(topicSlug);
  if (!topic || topic.unitId !== unit.id) {
    return <p className="text-sm text-muted-foreground">Topic not found.</p>;
  }
  const content = await getTopicContentByTopicId(topic.id);

  return (
    <TopicEditor
      topic={topic}
      domain={domain}
      unit={unit}
      initialContent={content?.contentJson ?? null}
    />
  );
}
