import { eq } from "drizzle-orm";
import { db } from "@/lib/db/client";
import {
  hrDomains,
  hrTopicContents,
  hrTopics,
  hrUnits,
} from "@/lib/db/schema";

export type HrStatus = "draft" | "published";

export interface HrDomain {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  position: number;
  status: HrStatus;
}

export interface HrUnit {
  id: number;
  domainId: number;
  title: string;
  slug: string;
  description?: string | null;
  position: number;
  status: HrStatus;
}

export interface HrTopic {
  id: number;
  unitId: number;
  title: string;
  slug: string;
  description?: string | null;
  position: number;
  status: HrStatus;
}

export async function findDomainBySlug(slug: string): Promise<HrDomain | undefined> {
  const rows = await db.select().from(hrDomains).where(eq(hrDomains.slug, slug));
  return rows[0];
}

export async function findUnitBySlug(slug: string): Promise<HrUnit | undefined> {
  const rows = await db.select().from(hrUnits).where(eq(hrUnits.slug, slug));
  return rows[0];
}

export async function findTopicBySlug(slug: string): Promise<HrTopic | undefined> {
  const rows = await db.select().from(hrTopics).where(eq(hrTopics.slug, slug));
  return rows[0];
}

export async function findDomainById(id: number): Promise<HrDomain | undefined> {
  const rows = await db.select().from(hrDomains).where(eq(hrDomains.id, id));
  return rows[0];
}

export async function findUnitById(id: number): Promise<HrUnit | undefined> {
  const rows = await db.select().from(hrUnits).where(eq(hrUnits.id, id));
  return rows[0];
}

export async function findTopicById(id: number): Promise<HrTopic | undefined> {
  const rows = await db.select().from(hrTopics).where(eq(hrTopics.id, id));
  return rows[0];
}

export async function getAllDomains(): Promise<HrDomain[]> {
  return db.select().from(hrDomains).orderBy(hrDomains.position);
}

export async function getAllUnits(): Promise<HrUnit[]> {
  return db.select().from(hrUnits).orderBy(hrUnits.position);
}

export async function getAllTopics(): Promise<HrTopic[]> {
  return db.select().from(hrTopics).orderBy(hrTopics.position);
}

export async function getUnitsByDomainId(domainId: number): Promise<HrUnit[]> {
  return db
    .select()
    .from(hrUnits)
    .where(eq(hrUnits.domainId, domainId))
    .orderBy(hrUnits.position);
}

export async function getTopicsByUnitId(unitId: number): Promise<HrTopic[]> {
  return db
    .select()
    .from(hrTopics)
    .where(eq(hrTopics.unitId, unitId))
    .orderBy(hrTopics.position);
}

export async function getTopicContentByTopicId(
  topicId: number
): Promise<{ contentJson: unknown; contentVersion: number } | undefined> {
  const rows = await db
    .select({
      contentJson: hrTopicContents.contentJson,
      contentVersion: hrTopicContents.contentVersion,
    })
    .from(hrTopicContents)
    .where(eq(hrTopicContents.topicId, topicId));
  return rows[0];
}
