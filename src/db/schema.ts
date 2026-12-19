import {
  boolean,
  doublePrecision,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/pg-core";

/**
 * Business enquiries submitted through the global conversion form.
 * Every field maps 1:1 to the contact module in the UI.
 */
export const enquiries = pgTable(
  "enquiries",
  {
    id: integer().primaryKey().generatedByDefaultAsIdentity(),
    name: varchar("name", { length: 160 }).notNull(),
    email: varchar("email", { length: 200 }).notNull(),
    company: varchar("company", { length: 180 }),
    phone: varchar("phone", { length: 60 }),
    whatsapp: boolean("whatsapp_opt_in").notNull().default(false),
    service: varchar("service", { length: 120 }).notNull(),
    projectType: varchar("project_type", { length: 140 }),
    budget: varchar("budget", { length: 80 }).notNull(),
    timeline: varchar("timeline", { length: 80 }),
    message: text("message").notNull(),
    source: varchar("source", { length: 120 }),
    status: varchar("status", { length: 40 }).notNull().default("new"),
    score: doublePrecision("qualification_score"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("enquiries_status_idx").on(table.status), index("enquiries_created_idx").on(table.createdAt)],
);

/** Newsletter / insight list signups. */
export const subscribers = pgTable(
  "subscribers",
  {
    id: integer().primaryKey().generatedByDefaultAsIdentity(),
    email: varchar("email", { length: 220 }).notNull(),
    interest: varchar("interest", { length: 120 }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("subscribers_email_uidx").on(table.email)],
);

/** Lightweight analytics for concept-project engagement. */
export const projectViews = pgTable(
  "project_views",
  {
    id: integer().primaryKey().generatedByDefaultAsIdentity(),
    slug: varchar("slug", { length: 80 }).notNull(),
    referrer: varchar("referrer", { length: 200 }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("project_views_slug_idx").on(table.slug)],
);

export type Enquiry = typeof enquiries.$inferSelect;
export type NewEnquiry = typeof enquiries.$inferInsert;
export type Subscriber = typeof subscribers.$inferSelect;
export type ProjectView = typeof projectViews.$inferSelect;
