import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Watch history table - tracks user video viewing history
 */
export const watchHistory = mysqlTable("watch_history", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id").notNull(),
  videoId: varchar("video_id", { length: 64 }).notNull(),
  videoTitle: text("video_title"),
  videoThumbnail: text("video_thumbnail"),
  videoDuration: int("video_duration"), // in seconds
  category: varchar("category", { length: 64 }), // "study" or "game"
  watchedAt: timestamp("watched_at").defaultNow().notNull(),
  watchDuration: int("watch_duration"), // in seconds - how long they actually watched
});

export type WatchHistory = typeof watchHistory.$inferSelect;
export type InsertWatchHistory = typeof watchHistory.$inferInsert;

/**
 * Category preferences table - tracks user's category viewing patterns
 */
export const categoryPreferences = mysqlTable("category_preferences", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id").notNull().unique(),
  studyWatchTime: int("study_watch_time").default(0).notNull(), // total seconds watched in study category
  gameWatchTime: int("game_watch_time").default(0).notNull(), // total seconds watched in game category
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export type CategoryPreference = typeof categoryPreferences.$inferSelect;
export type InsertCategoryPreference = typeof categoryPreferences.$inferInsert;

/**
 * Favorites table - user's favorite videos
 */
export const favorites = mysqlTable("favorites", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id").notNull(),
  videoId: varchar("video_id", { length: 64 }).notNull(),
  videoTitle: text("video_title"),
  videoThumbnail: text("video_thumbnail"),
  category: varchar("category", { length: 64 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Favorite = typeof favorites.$inferSelect;
export type InsertFavorite = typeof favorites.$inferInsert;

/**
 * User settings table - stores user preferences
 */
export const userSettings = mysqlTable("user_settings", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id").notNull().unique(),
  preferredQuality: varchar("preferred_quality", { length: 16 }).default("720p").notNull(), // 8k, 4k, 1080p, 720p, 360p
  preferredPlayMode: varchar("preferred_play_mode", { length: 32 }).default("embed").notNull(), // embed, stream, noCookie
  theme: varchar("theme", { length: 16 }).default("light").notNull(), // light, dark
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export type UserSetting = typeof userSettings.$inferSelect;
export type InsertUserSetting = typeof userSettings.$inferInsert;