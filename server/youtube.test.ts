import { describe, expect, it } from "vitest";
import { searchYouTubeVideos } from "./youtube";

describe("YouTube API Integration", () => {
  it("should successfully search for videos with valid API key", async () => {
    const result = await searchYouTubeVideos({
      query: "programming tutorial",
      maxResults: 5,
    });

    expect(result).toBeDefined();
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
    
    // Verify video structure
    const video = result[0];
    expect(video).toHaveProperty("id");
    expect(video).toHaveProperty("title");
    expect(video).toHaveProperty("thumbnail");
    expect(video).toHaveProperty("durationSeconds");
    expect(typeof video.durationSeconds).toBe("number");
  }, 10000); // 10 second timeout for API call
});
