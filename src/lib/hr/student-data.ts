// Student-facing published HackerRank Preparation data.
// Reads only status='published' rows from Neon and maps them onto the
// existing static data shape (src/data/hackerrank-syllabus.ts) so the
// student UI, routes and progress tracking keep working unchanged.
import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db/client";
import { hrDomains, hrTopicContents, hrTopics, hrUnits } from "@/lib/db/schema";
import type {
  SyllabusDomain,
  SyllabusTopic,
  SyllabusUnit,
} from "@/data/hackerrank-syllabus";
import { hackerRankDomainById } from "@/data/hackerrank-syllabus";
import { idMap as domainIdMap } from "./domain-id-map";
import { idMap as unitIdMap } from "./unit-id-map";
import { idMap as topicIdMap } from "./topic-id-map";

// Reverse maps: database id -> legacy static id.
const domainIdByDb: Record<string, string> = {};
const unitIdByDb: Record<string, string> = {};
const topicIdByDb: Record<string, string> = {};
for (const [old, neu] of Object.entries(domainIdMap)) domainIdByDb[neu] = old;
for (const [old, neu] of Object.entries(unitIdMap)) unitIdByDb[neu] = old;
for (const [old, neu] of Object.entries(topicIdMap)) topicIdByDb[neu] = old;

function legacyIdOf(idMap: Record<string, string>, dbId: number): string | undefined {
  return idMap[String(dbId)];
}

function staticTopicByLegacyId(id: string | undefined): SyllabusTopic | undefined {
  if (!id) return undefined;
  for (const domain of Object.values(hackerRankDomainById)) {
    const topic = domain.units.flatMap((u) => u.topics).find((t) => t.id === id);
    if (topic) return topic;
  }
  return undefined;
}

async function getTopicContentMap() {
  const rows = await db.select().from(hrTopicContents);
  const map: Record<number, unknown> = {};
  for (const row of rows) map[row.topicId] = row.contentJson;
  return map;
}

async function getPublishedDomains() {
  return db
    .select()
    .from(hrDomains)
    .where(eq(hrDomains.status, "published"))
    .orderBy(asc(hrDomains.position));
}

async function getPublishedUnits(domainId: number) {
  return db
    .select()
    .from(hrUnits)
    .where(eq(hrUnits.domainId, domainId))
    .orderBy(asc(hrUnits.position));
}

async function getPublishedTopics(unitId: number) {
  return db
    .select()
    .from(hrTopics)
    .where(eq(hrTopics.unitId, unitId))
    .orderBy(asc(hrTopics.position));
}

export async function getPublishedHackerRankSyllabus(): Promise<SyllabusDomain[]> {
  const domains = await getPublishedDomains();
  const contentMap = await getTopicContentMap();
  const result: SyllabusDomain[] = [];

  for (const domainRow of domains) {
    const domainLegacyId = legacyIdOf(domainIdByDb, domainRow.id) ?? domainRow.slug;
    const staticDomain = hackerRankDomainById[domainLegacyId] ?? {
      id: domainLegacyId,
      name: domainRow.name,
      shortName: domainRow.name,
      description: domainRow.description ?? "",
      icon: "BookOpen",
      color: "bg-blue-500",
      units: [],
    };

    const units: SyllabusUnit[] = [];
    for (const unitRow of await getPublishedUnits(domainRow.id)) {
      const unitLegacyId = legacyIdOf(unitIdByDb, unitRow.id) ?? unitRow.slug;
      const staticUnit = (staticDomain.units ?? []).find((u) => u.id === unitLegacyId) ?? {
        id: unitLegacyId,
        title: unitRow.title,
        description: unitRow.description ?? undefined,
        topics: [],
      };

      const topics: SyllabusTopic[] = [];
      for (const topicRow of await getPublishedTopics(unitRow.id)) {
        const topicLegacyId = legacyIdOf(topicIdByDb, topicRow.id) ?? topicRow.slug;
        const staticTopic = staticTopicByLegacyId(topicLegacyId) ?? {
          id: topicLegacyId,
          name: topicRow.title,
          description: topicRow.description ?? undefined,
          subtopics: [],
          learningResources: [],
        };
        const topicContent = contentMap[topicRow.id] ?? null;
        topics.push({ ...staticTopic, id: topicLegacyId, ...(topicContent ? { contentJson: topicContent } : {}) } as SyllabusTopic);
      }
      units.push({ ...staticUnit, id: unitLegacyId, topics });
    }
    result.push({
      ...staticDomain,
      id: domainLegacyId,
      name: domainRow.name,
      description: domainRow.description ?? staticDomain.description,
      units,
    });
  }

  return result;
}
