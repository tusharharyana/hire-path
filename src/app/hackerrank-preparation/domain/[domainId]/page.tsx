export const dynamic = "force-dynamic";

import Link from "next/link";
import HackerRankDomainClient from "@/components/hr/student/HackerRankDomainClient";
import { getPublishedHackerRankSyllabus } from "@/lib/hr/student-data";

export default async function HackerRankDomainPage({
  params,
}: {
  params: Promise<{ domainId: string }>;
}) {
  const { domainId } = await params;
  const domains = await getPublishedHackerRankSyllabus();
  const domain = domains.find((d) => d.id === domainId);
  if (!domain) {
    return (
      <div className="page-container">
        <h1 className="text-lg font-semibold">Not found</h1>
        <p className="mt-1 text-sm text-muted-foreground">Domain not found.</p>
        <Link href="/hackerrank-preparation" className="mt-4 inline-flex text-sm text-primary underline">
          ← Back to HackerRank Preparation
        </Link>
      </div>
    );
  }
  return <HackerRankDomainClient domain={domain} />;
}
