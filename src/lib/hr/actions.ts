"use server";

import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/lib/db/client";
import { hrDomains, hrTopicContents, hrTopics, hrUnits } from "@/lib/db/schema";
import { requireAdmin } from "@/lib/auth/require-admin";
import type { HrStatus } from "@/lib/hr/queries";

// ------------------------------------------------------------
// Validation schemas
// ------------------------------------------------------------

const statusSchema = z.enum(["draft", "published"]);

const baseSchema = z.object({
  name: z.string().min(1).max(120),
  slug: z.string().optional(),
  description: z.string().optional(),
  position: z.number().int().optional(),
  status: statusSchema.optional(),
});

const domainInputSchema = baseSchema;
const unitInputSchema = baseSchema.extend({ domainId: z.number().int() });
const topicInputSchema = baseSchema.extend({ unitId: z.number().int() });

export type DomainInput = z.infer<typeof domainInputSchema>;
export type UnitInput = z.infer<typeof unitInputSchema>;
export type TopicInput = z.infer<typeof topicInputSchema>;

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseInput<S extends z.ZodTypeAny>(schema: S, value: unknown, what: string): z.infer<S> {
  const result = schema.safeParse(value);
  if (!result.success) {
    throw new Error(
      `${what}: ${result.error.issues.map((i) => i.message).join(", ")}`
    );
  }
  return result.data;
}

async function findOne(table: any, where: (t: any) => any): Promise<any | undefined> {
  const rows = await db.select().from(table).where(where(table));
  return (rows[0] as any | undefined) ?? undefined;
}

async function findBySlug<T extends { slug: string }>(
  table: any,
  slug: string,
  exceptId?: number
): Promise<T | undefined> {
  const rows = await db.select().from(table).where(eq(table.slug, slug));
  if (exceptId !== undefined) {
    return (rows.find((r: any) => r.id !== exceptId) as T | undefined) ?? undefined;
  }
  return (rows[0] as T | undefined) ?? undefined;
}

// ------------------------------------------------------------
// Result helpers
// ------------------------------------------------------------

type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function ok<T>(value: T): Result<T> {
  return { ok: true, value };
}

function fail(error: string): Result<never> {
  return { ok: false, error };
}

// ------------------------------------------------------------
// Domains
// ------------------------------------------------------------

export async function createDomain(input: DomainInput): Promise<Result<any>> {
  await requireAdmin();
  const data = parseInput(domainInputSchema, input, "Invalid domain input");
  const slug = data.slug ? slugify(data.slug) : slugify(data.name);
  if (await findBySlug(hrDomains, slug)) return fail("A domain with this slug already exists");
  try {
    const [row] = await db
      .insert(hrDomains)
      .values({
        name: data.name,
        slug,
        description: data.description,
        position: data.position ?? 0,
        status: data.status ?? "draft",
      })
      .returning();
    return ok(row);
  } catch (err: any) {
    return fail(err?.message ?? "Failed to create domain");
  }
}

export async function updateDomain(id: number, input: DomainInput): Promise<Result<any>> {
  await requireAdmin();
  const data = parseInput(domainInputSchema, input, "Invalid domain input");
  if (data.slug) {
    const slug = slugify(data.slug);
    if (await findBySlug(hrDomains, slug, id)) {
      return fail("A domain with this slug already exists");
    }
  }
  try {
    const [row] = await db
      .update(hrDomains)
      .set({
        name: data.name,
        slug: data.slug ? slugify(data.slug) : undefined,
        description: data.description,
        position: data.position ?? undefined,
        status: data.status,
      })
      .where(eq(hrDomains.id, id))
      .returning();
    return ok(row);
  } catch (err: any) {
    return fail(err?.message ?? "Failed to update domain");
  }
}

export async function deleteDomain(id: number): Promise<Result<true>> {
  await requireAdmin();
  try {
    await db.delete(hrDomains).where(eq(hrDomains.id, id));
    return ok(true);
  } catch (err: any) {
    return fail(err?.message ?? "Failed to delete domain");
  }
}

export async function setDomainStatus(id: number, status: HrStatus): Promise<Result<true>> {
  await requireAdmin();
  try {
    await db
      .update(hrDomains)
      .set({ status, updatedAt: new Date() })
      .where(eq(hrDomains.id, id));
    return ok(true);
  } catch (err: any) {
    return fail(err?.message ?? "Failed to update status");
  }
}

// ------------------------------------------------------------
// Units
// ------------------------------------------------------------

export async function createUnit(input: UnitInput): Promise<Result<any>> {
  await requireAdmin();
  const data = parseInput(unitInputSchema, input, "Invalid unit input");
  const slug = data.slug ? slugify(data.slug) : slugify(data.name);
  if (await findBySlug(hrUnits, slug)) return fail("A unit with this slug already exists");
  try {
    const [row] = await db
      .insert(hrUnits)
      .values({
        domainId: data.domainId,
        title: data.name,
        slug,
        description: data.description,
        position: data.position ?? 0,
        status: data.status ?? "draft",
      })
      .returning();
    return ok(row);
  } catch (err: any) {
    return fail(err?.message ?? "Failed to create unit");
  }
}

export async function updateUnit(id: number, input: UnitInput): Promise<Result<any>> {
  await requireAdmin();
  const data = parseInput(unitInputSchema, input, "Invalid unit input");
  if (data.slug) {
    const slug = slugify(data.slug);
    if (await findBySlug(hrUnits, slug, id)) {
      return fail("A unit with this slug already exists");
    }
  }
  try {
    const [row] = await db
      .update(hrUnits)
      .set({
        domainId: data.domainId,
        title: data.name,
        slug: data.slug ? slugify(data.slug) : undefined,
        description: data.description,
        position: data.position ?? undefined,
        status: data.status,
      })
      .where(eq(hrUnits.id, id))
      .returning();
    return ok(row);
  } catch (err: any) {
    return fail(err?.message ?? "Failed to update unit");
  }
}

export async function deleteUnit(id: number): Promise<Result<true>> {
  await requireAdmin();
  try {
    await db.delete(hrUnits).where(eq(hrUnits.id, id));
    return ok(true);
  } catch (err: any) {
    return fail(err?.message ?? "Failed to delete unit");
  }
}

export async function setUnitStatus(id: number, status: HrStatus): Promise<Result<true>> {
  await requireAdmin();
  try {
    await db
      .update(hrUnits)
      .set({ status, updatedAt: new Date() })
      .where(eq(hrUnits.id, id));
    return ok(true);
  } catch (err: any) {
    return fail(err?.message ?? "Failed to update status");
  }
}

// ------------------------------------------------------------
// Topics
// ------------------------------------------------------------

export async function createTopic(input: TopicInput): Promise<Result<any>> {
  await requireAdmin();
  const data = parseInput(topicInputSchema, input, "Invalid topic input");
  const slug = data.slug ? slugify(data.slug) : slugify(data.name);
  if (await findBySlug(hrTopics, slug)) return fail("A topic with this slug already exists");
  try {
    const [row] = await db
      .insert(hrTopics)
      .values({
        unitId: data.unitId,
        title: data.name,
        slug,
        description: data.description,
        position: data.position ?? 0,
        status: data.status ?? "draft",
      })
      .returning();
    return ok(row);
  } catch (err: any) {
    return fail(err?.message ?? "Failed to create topic");
  }
}

export async function updateTopic(id: number, input: TopicInput): Promise<Result<any>> {
  await requireAdmin();
  const data = parseInput(topicInputSchema, input, "Invalid topic input");
  if (data.slug) {
    const slug = slugify(data.slug);
    if (await findBySlug(hrTopics, slug, id)) {
      return fail("A topic with this slug already exists");
    }
  }
  try {
    const [row] = await db
      .update(hrTopics)
      .set({
        unitId: data.unitId,
        title: data.name,
        slug: data.slug ? slugify(data.slug) : undefined,
        description: data.description,
        position: data.position ?? undefined,
        status: data.status,
      })
      .where(eq(hrTopics.id, id))
      .returning();
    return ok(row);
  } catch (err: any) {
    return fail(err?.message ?? "Failed to update topic");
  }
}

export async function deleteTopic(id: number): Promise<Result<true>> {
  await requireAdmin();
  try {
    await db.delete(hrTopics).where(eq(hrTopics.id, id));
    return ok(true);
  } catch (err: any) {
    return fail(err?.message ?? "Failed to delete topic");
  }
}

export async function setTopicStatus(id: number, status: HrStatus): Promise<Result<true>> {
  await requireAdmin();
  try {
    await db
      .update(hrTopics)
      .set({ status, updatedAt: new Date() })
      .where(eq(hrTopics.id, id));
    return ok(true);
  } catch (err: any) {
    return fail(err?.message ?? "Failed to update status");
  }
}

// ------------------------------------------------------------
// Topic content (Tiptap JSON document)
// ------------------------------------------------------------

export async function saveTopicContent(input: {
  topicId: number;
  contentJson: unknown;
  publish?: boolean;
}): Promise<Result<{ id: number; contentVersion: number }>> {
  await requireAdmin();
  const content = input.contentJson;
  if (!content || typeof content !== "object" || (content as any).type !== "doc") {
    return fail("Invalid document: expected a JSON object with type 'doc'");
  }
  try {
    const existing = await findOne(hrTopicContents, (t) => eq(t.topicId, input.topicId));
    let row;
    if (existing) {
      const version = (existing.contentVersion as number) + 1;
      const updated = await db
        .update(hrTopicContents)
        .set({
          contentJson: content as never,
          contentVersion: version,
          updatedAt: new Date(),
        })
        .where(eq(hrTopicContents.topicId, input.topicId))
        .returning();
      row = updated[0];
    } else {
      const inserted = await db
        .insert(hrTopicContents)
        .values({
          topicId: input.topicId,
          contentJson: content as never,
          contentVersion: 1,
        })
        .returning();
      row = inserted[0];
    }
    if (input.publish) {
      await db
        .update(hrTopics)
        .set({ status: "published", updatedAt: new Date() })
        .where(eq(hrTopics.id, input.topicId));
    }
    return ok(row);
  } catch (err: any) {
    return fail(err?.message ?? "Failed to save topic content");
  }
}
