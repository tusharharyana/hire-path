export const dynamic = "force-dynamic";

import { requireAdmin } from "@/lib/auth/require-admin";
import {
  getAllDomains,
  getTopicsByUnitId,
  getUnitsByDomainId,
} from "@/lib/hr/queries";
import DomainAdminList from "@/components/admin/hr/DomainAdminList";

export default async function AdminHackerRankPage() {
  await requireAdmin();
  const domains = await getAllDomains();

  const counts: Record<number, { units: number; topics: number }> = {};
  for (const domain of domains) {
    const units = await getUnitsByDomainId(domain.id);
    let topicCount = 0;
    for (const unit of units) {
      const topics = await getTopicsByUnitId(unit.id);
      topicCount += topics.length;
    }
    counts[domain.id] = { units: units.length, topics: topicCount };
  }

  return <DomainAdminList domains={domains} counts={counts} />;
}
