export const dynamic = "force-dynamic";

import { requireAdmin } from "@/lib/auth/require-admin";
import { findDomainBySlug, getTopicsByUnitId, getUnitsByDomainId } from "@/lib/hr/queries";
import UnitAdminList from "@/components/admin/hr/UnitAdminList";

export default async function AdminDomainDetailPage({
  params,
}: {
  params: Promise<{ domainSlug: string }>;
}) {
  await requireAdmin();
  const { domainSlug } = await params;
  const domain = await findDomainBySlug(domainSlug);
  if (!domain) {
    return <p className="text-sm text-muted-foreground">Domain not found.</p>;
  }
  const units = await getUnitsByDomainId(domain.id);
  const topicCounts: Record<number, number> = {};
  for (const unit of units) {
    const topics = await getTopicsByUnitId(unit.id);
    topicCounts[unit.id] = topics.length;
  }
  return <UnitAdminList units={units} domainId={domain.id} domainSlug={domain.slug} topicCounts={topicCounts} />;
}
