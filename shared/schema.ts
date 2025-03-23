import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Server model
export const servers = pgTable("servers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  repoUrl: text("repo_url").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  language: text("language").notNull(),
  scope: text("scope").notNull(),
  os: text("os"),
  isOfficial: boolean("is_official").default(false),
  stars: integer("stars").default(0),
  forks: integer("forks").default(0),
  updatedAt: text("updated_at"), // Stored as text for human-readable format like "2 days ago"
  tags: text("tags").array(),
});

// Category model
export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  count: integer("count").default(0),
});

// Insert schemas
export const insertServerSchema = createInsertSchema(servers).omit({
  id: true,
});

export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
});

// Select types
export type Server = typeof servers.$inferSelect;
export type InsertServer = z.infer<typeof insertServerSchema>;
export type Category = typeof categories.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;

// Define server language types for strong typing
export const languageTypes = ['python', 'typescript', 'go', 'rust', 'csharp', 'java'] as const;
export type LanguageType = typeof languageTypes[number];

// Define server scope types for strong typing
export const scopeTypes = ['cloud', 'local', 'both'] as const;
export type ScopeType = typeof scopeTypes[number];

// Define OS types for strong typing
export const osTypes = ['macos', 'windows', 'linux', 'all'] as const;
export type OsType = typeof osTypes[number];

// Constants for categories
export const categoryTypes = [
  'browser-automation', 
  'art-culture', 
  'cloud-platforms', 
  'command-line', 
  'communication',
  'customer-data-platforms', 
  'databases', 
  'developer-tools', 
  'file-systems', 
  'finance-fintech',
  'gaming', 
  'knowledge-memory', 
  'location-services', 
  'marketing', 
  'monitoring',
  'search', 
  'security', 
  'travel-transportation', 
  'version-control', 
  'other-tools'
] as const;
export type CategoryType = typeof categoryTypes[number];
