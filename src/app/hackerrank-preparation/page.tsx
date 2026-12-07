export const dynamic = "force-dynamic";

import HackerRankPreparationClient from "@/components/hr/student/HackerRankPreparationClient";
import { getPublishedHackerRankSyllabus } from "@/lib/hr/student-data";

export default async function HackerRankPreparationPage() {
  const domains = await getPublishedHackerRankSyllabus();
  return <HackerRankPreparationClient domains={domains} />;
}
