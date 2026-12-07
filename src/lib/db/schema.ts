import {
  foreignKey,
  index,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

// ============================================================
// HackerRank Preparation CMS schema (Neon PostgreSQL + Drizzle)
// Tables:
//   hr_domains, hr_units, hr_topics, hr_topic_contents
// plus hr_topic_id_map (written by the static-data migration to
// translate legacy static topic ids to database ids).
// ============================================================

export const hrStatusEnum = ["draft", "published"] as const;
export type HrStatus = (typeof hrStatusEnum)[number];

export const hrDomains = pgTable(
  "hr_domains",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    slug: text("slug").notNull().unique(),
    description: text("description"),
    position: integer("position").notNull().default(0),
    status: text("status", { enum: hrStatusEnum }).notNull().default("draft"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => [index("hr_domains_position_idx").on(table.position)]
);

export const hrUnits = pgTable(
  "hr_units",
  {
    id: serial("id").primaryKey(),
    domainId: integer("domain_id").notNull(),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    description: text("description"),
    position: integer("position").notNull().default(0),
    status: text("status", { enum: hrStatusEnum }).notNull().default("draft"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => [
    index("hr_units_domain_id_idx").on(table.domainId),
    foreignKey({
      name: "hr_units_domain_id_fk",
      columns: [table.domainId],
      foreignColumns: [hrDomains.id],
    })
      .onDelete("cascade"),
  ]
);

export const hrTopics = pgTable(
  "hr_topics",
  {
    id: serial("id").primaryKey(),
    unitId: integer("unit_id").notNull(),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    description: text("description"),
    position: integer("position").notNull().default(0),
    status: text("status", { enum: hrStatusEnum }).notNull().default("draft"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => [
    index("hr_topics_unit_id_idx").on(table.unitId),
    foreignKey({
      name: "hr_topics_unit_id_fk",
      columns: [table.unitId],
      foreignColumns: [hrUnits.id],
    })
      .onDelete("cascade"),
  ]
);

export const hrTopicContents = pgTable(
  "hr_topic_contents",
  {
    id: serial("id").primaryKey(),
    topicId: integer("topic_id").notNull().unique(),
    contentJson: jsonb("content_json"),
    contentVersion: integer("content_version").notNull().default(1),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => [
    index("hr_topic_contents_topic_id_idx").on(table.topicId),
    foreignKey({
      name: "hr_topic_contents_topic_id_fk",
      columns: [table.topicId],
      foreignColumns: [hrTopics.id],
    })
      .onDelete("cascade"),
  ]
);

// Legacy static topic id -> database topic id (written by the migration).
export const hrTopicIdMap = pgTable(
  "hr_topic_id_map",
  {
    oldId: text("old_id").notNull().unique(),
    newId: text("new_id").notNull(),
  },
  (table) => [index("hr_topic_id_map_old_id_idx").on(table.oldId)]
);

export type HrDomainRow = typeof hrDomains.$inferSelect;
export type HrUnitRow = typeof hrUnits.$inferSelect;
export type HrTopicRow = typeof hrTopics.$inferSelect;
export type HrTopicContentRow = typeof hrTopicContents.$inferSelect;
export type HrTopicIdMapRow = typeof hrTopicIdMap.$inferSelect;
