import { and, desc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { categoryPreferences, favorites, InsertCategoryPreference, InsertFavorite, InsertUser, InsertUserSetting, InsertWatchHistory, userSettings, users, watchHistory } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Watch History helpers
export async function addWatchHistory(history: InsertWatchHistory) {
  const db = await getDb();
  if (!db) return;
  await db.insert(watchHistory).values(history);
}

export async function getWatchHistoryByUser(userId: number, limit = 50) {
  const db = await getDb();
  if (!db) return [];
  const result = await db.select().from(watchHistory).where(eq(watchHistory.userId, userId)).orderBy(desc(watchHistory.watchedAt)).limit(limit);
  return result;
}

// Category Preferences helpers
export async function getCategoryPreferences(userId: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(categoryPreferences).where(eq(categoryPreferences.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function upsertCategoryPreferences(userId: number, studyTime: number, gameTime: number) {
  const db = await getDb();
  if (!db) return;
  await db.insert(categoryPreferences).values({
    userId,
    studyWatchTime: studyTime,
    gameWatchTime: gameTime,
  }).onDuplicateKeyUpdate({
    set: {
      studyWatchTime: studyTime,
      gameWatchTime: gameTime,
    },
  });
}

// Favorites helpers
export async function addFavorite(favorite: InsertFavorite) {
  const db = await getDb();
  if (!db) return;
  await db.insert(favorites).values(favorite);
}

export async function removeFavorite(userId: number, videoId: string) {
  const db = await getDb();
  if (!db) return;
  await db.delete(favorites).where(and(eq(favorites.userId, userId), eq(favorites.videoId, videoId)));
}

export async function getFavoritesByUser(userId: number) {
  const db = await getDb();
  if (!db) return [];
  const result = await db.select().from(favorites).where(eq(favorites.userId, userId)).orderBy(desc(favorites.createdAt));
  return result;
}

export async function isFavorite(userId: number, videoId: string) {
  const db = await getDb();
  if (!db) return false;
  const result = await db.select().from(favorites).where(and(eq(favorites.userId, userId), eq(favorites.videoId, videoId))).limit(1);
  return result.length > 0;
}

// User Settings helpers
export async function getUserSettings(userId: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(userSettings).where(eq(userSettings.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function upsertUserSettings(userId: number, settings: Partial<InsertUserSetting>) {
  const db = await getDb();
  if (!db) return;
  await db.insert(userSettings).values({
    userId,
    ...settings,
  }).onDuplicateKeyUpdate({
    set: settings,
  });
}
