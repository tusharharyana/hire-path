export const dynamic = "force-dynamic";

import Link from "next/link";
import { requireAdmin } from "@/lib/auth/require-admin";
import { getAllDomains, getAllTopics, getAllUnits } from "@/lib/hr/queries";
import { PageHeader } from "@/components/design/PageHeader";
import { Card } from "@/components/ui/card";

export default async function AdminDashboardPage() {
  await requireAdmin();
  const [domains, units, topics] = await Promise.all([
    getAllDomains(),
    getAllUnits(),
    getAllTopics(),
  ]);
  const publishedTopics = topics.filter((t) => t.status === "published").length;
  const draftTopics = topics.length - publishedTopics;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Overview of the HackerRank Preparation CMS."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <Card className="p-4 rounded-2xl border-border/80 shadow-sm">
          <p className="text-xs font-medium text-muted-foreground">Total domains</p>
          <p className="text-2xl font-semibold tracking-tight">{domains.length}</p>
        </Card>
        <Card className="p-4 rounded-2xl border-border/80 shadow-sm">
          <p className="text-xs font-medium text-muted-foreground">Total units</p>
          <p className="text-2xl font-semibold tracking-tight">{units.length}</p>
        </Card>
        <Card className="p-4 rounded-2xl border-border/80 shadow-sm">
          <p className="text-xs font-medium text-muted-foreground">Total topics</p>
          <p className="text-2xl font-semibold tracking-tight">{topics.length}</p>
        </Card>
        <Card className="p-4 rounded-2xl border-border/80 shadow-sm">
          <p className="text-xs font-medium text-muted-foreground">Published topics</p>
          <p className="text-2xl font-semibold tracking-tight">{publishedTopics}</p>
        </Card>
        <Card className="p-4 rounded-2xl border-border/80 shadow-sm">
          <p className="text-xs font-medium text-muted-foreground">Draft topics</p>
          <p className="text-2xl font-semibold tracking-tight">{draftTopics}</p>
        </Card>
      </div>
      <div>
        <Link
          href="/admin/hackerrank"
          className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-primary bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-colors"
        >
          Open HackerRank Preparation management
        </Link>
      </div>
    </div>
  );
}
