export const dynamic = "force-dynamic";

import { requireAdmin } from "@/lib/auth/require-admin";
import { findDomainBySlug, findUnitBySlug, getTopicsByUnitId } from "@/lib/hr/queries";
import TopicAdminList from "@/components/admin/hr/TopicAdminList";

export default async function AdminUnitDetailPage({
  params,
}: {
  params: Promise<{ domainSlug: string; unitSlug: string }>;
}) {
  await requireAdmin();
  const { domainSlug, unitSlug } = await params;
  const domain = await findDomainBySlug(domainSlug);
  if (!domain) {
    return <p className="text-sm text-muted-foreground">Domain not found.</p>;
  }
  const unit = await findUnitBySlug(unitSlug);
  if (!unit || unit.domainId !== domain.id) {
    return <p className="text-sm text-muted-foreground">Unit not found.</p>;
  }
  const topics = await getTopicsByUnitId(unit.id);
  return <TopicAdminList topics={topics} unitId={unit.id} domainSlug={domain.slug} unitSlug={unit.slug} />;
}
