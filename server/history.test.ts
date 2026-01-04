import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(userId: number = 1): TrpcContext {
  const user: AuthenticatedUser = {
    id: userId,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("Watch History and Favorites", () => {
  it("should add watch history for authenticated user", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.history.addWatch({
      videoId: "test-video-123",
      videoTitle: "Test Video",
      videoThumbnail: "https://example.com/thumb.jpg",
      videoDuration: 300,
      category: "study",
      watchDuration: 150,
    });

    expect(result).toEqual({ success: true });
  });

  it("should retrieve watch history for authenticated user", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Add a watch history entry first
    await caller.history.addWatch({
      videoId: "test-video-456",
      videoTitle: "Another Test Video",
      videoDuration: 200,
      category: "game",
      watchDuration: 100,
    });

    const history = await caller.history.getHistory({ limit: 10 });

    expect(Array.isArray(history)).toBe(true);
  });

  it("should add and remove favorites", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Add favorite
    const addResult = await caller.history.addFavorite({
      videoId: "fav-video-789",
      videoTitle: "Favorite Video",
      videoThumbnail: "https://example.com/fav.jpg",
      category: "study",
    });

    expect(addResult).toEqual({ success: true });

    // Check if favorited
    const isFav = await caller.history.isFavorite({ videoId: "fav-video-789" });
    expect(isFav).toBe(true);

    // Remove favorite
    const removeResult = await caller.history.removeFavorite({ videoId: "fav-video-789" });
    expect(removeResult).toEqual({ success: true });
  });
});

describe("AI Recommendations", () => {
  it("should generate personalized recommendations based on watch history", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const recommendations = await caller.recommendations.getPersonalized({ maxResults: 5 });

    expect(recommendations).toHaveProperty("videos");
    expect(recommendations).toHaveProperty("preferredCategory");
    expect(Array.isArray(recommendations.videos)).toBe(true);
    expect(["study", "game"]).toContain(recommendations.preferredCategory);
  });
});
