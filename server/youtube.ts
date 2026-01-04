import axios from "axios";
import { ENV } from "./_core/env";

const YOUTUBE_API_BASE = "https://www.googleapis.com/youtube/v3";

export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  channelTitle: string;
  publishedAt: string;
  duration: string; // ISO 8601 duration format
  durationSeconds: number;
  viewCount: string;
  likeCount: string;
}

export interface YouTubeSearchParams {
  query: string;
  maxResults?: number;
  category?: string;
  order?: "relevance" | "date" | "viewCount" | "rating";
}

/**
 * Parse ISO 8601 duration to seconds
 * Example: PT1H2M10S -> 3730 seconds
 */
function parseDuration(duration: string): number {
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;
  
  const hours = parseInt(match[1] || "0", 10);
  const minutes = parseInt(match[2] || "0", 10);
  const seconds = parseInt(match[3] || "0", 10);
  
  return hours * 3600 + minutes * 60 + seconds;
}

/**
 * Search YouTube videos
 */
export async function searchYouTubeVideos(params: YouTubeSearchParams): Promise<YouTubeVideo[]> {
  const apiKey = ENV.youtubeApiKey;
  if (!apiKey) {
    throw new Error("YouTube API key not configured");
  }

  try {
    // Step 1: Search for videos
    const searchResponse = await axios.get(`${YOUTUBE_API_BASE}/search`, {
      params: {
        key: apiKey,
        q: params.query,
        part: "snippet",
        type: "video",
        maxResults: params.maxResults || 20,
        order: params.order || "relevance",
        videoDuration: "any",
      },
    });

    const videoIds = searchResponse.data.items.map((item: any) => item.id.videoId).join(",");

    if (!videoIds) {
      return [];
    }

    // Step 2: Get video details including duration and statistics
    const detailsResponse = await axios.get(`${YOUTUBE_API_BASE}/videos`, {
      params: {
        key: apiKey,
        id: videoIds,
        part: "snippet,contentDetails,statistics",
      },
    });

    const videos: YouTubeVideo[] = detailsResponse.data.items.map((item: any) => ({
      id: item.id,
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.medium?.url || item.snippet.thumbnails.default?.url,
      channelTitle: item.snippet.channelTitle,
      publishedAt: item.snippet.publishedAt,
      duration: item.contentDetails.duration,
      durationSeconds: parseDuration(item.contentDetails.duration),
      viewCount: item.statistics.viewCount || "0",
      likeCount: item.statistics.likeCount || "0",
    }));

    return videos;
  } catch (error) {
    console.error("YouTube API error:", error);
    throw new Error("Failed to search YouTube videos");
  }
}

/**
 * Get video details by ID
 */
export async function getYouTubeVideoById(videoId: string): Promise<YouTubeVideo | null> {
  const apiKey = ENV.youtubeApiKey;
  if (!apiKey) {
    throw new Error("YouTube API key not configured");
  }

  try {
    const response = await axios.get(`${YOUTUBE_API_BASE}/videos`, {
      params: {
        key: apiKey,
        id: videoId,
        part: "snippet,contentDetails,statistics",
      },
    });

    if (!response.data.items || response.data.items.length === 0) {
      return null;
    }

    const item = response.data.items[0];
    return {
      id: item.id,
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.medium?.url || item.snippet.thumbnails.default?.url,
      channelTitle: item.snippet.channelTitle,
      publishedAt: item.snippet.publishedAt,
      duration: item.contentDetails.duration,
      durationSeconds: parseDuration(item.contentDetails.duration),
      viewCount: item.statistics.viewCount || "0",
      likeCount: item.statistics.likeCount || "0",
    };
  } catch (error) {
    console.error("YouTube API error:", error);
    return null;
  }
}

/**
 * Get recommended videos based on category
 */
export async function getRecommendedVideos(category: "study" | "game", maxResults = 10): Promise<YouTubeVideo[]> {
  const queries = {
    study: "programming tutorial OR math lesson OR science education OR language learning",
    game: "gaming OR gameplay OR game review OR esports",
  };

  return searchYouTubeVideos({
    query: queries[category],
    maxResults,
    order: "viewCount",
  });
}
