import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { fetchVideoStreamThroughProxy, generateProxyStreamUrl, fetchVideoInfoAlternative } from "./proxy";
import { addFavorite, addWatchHistory, getCategoryPreferences, getFavoritesByUser, getUserSettings, getWatchHistoryByUser, isFavorite, removeFavorite, upsertCategoryPreferences, upsertUserSettings } from "./db";
import { getRecommendedVideos, getYouTubeVideoById, searchYouTubeVideos } from "./youtube";
import { getStreamUrl, getProxyStream } from "./stream";
import { generateCustomDeployConfig, generatePublicUrl } from "./deploy";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // YouTube search and recommendations
  youtube: router({
    search: publicProcedure
      .input(z.object({
        query: z.string(),
        maxResults: z.number().optional(),
        category: z.string().optional(),
      }))
      .query(async ({ input }) => {
        return await searchYouTubeVideos({
          query: input.query,
          maxResults: input.maxResults,
          category: input.category,
        });
      }),
    
    getVideoById: publicProcedure
      .input(z.object({ videoId: z.string() }))
      .query(async ({ input }) => {
        return await getYouTubeVideoById(input.videoId);
      }),
    
    getRecommended: publicProcedure
      .input(z.object({
        category: z.enum(["study", "game"]),
        maxResults: z.number().optional(),
      }))
      .query(async ({ input }) => {
        return await getRecommendedVideos(input.category, input.maxResults);
      }),
  }),

  // Watch history and favorites
  history: router({
    addWatch: protectedProcedure
      .input(z.object({
        videoId: z.string(),
        videoTitle: z.string().optional(),
        videoThumbnail: z.string().optional(),
        videoDuration: z.number().optional(),
        category: z.string().optional(),
        watchDuration: z.number().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await addWatchHistory({
          userId: ctx.user.id,
          ...input,
        });
        
        // Update category preferences
        if (input.category && input.watchDuration) {
          const prefs = await getCategoryPreferences(ctx.user.id) || {
            studyWatchTime: 0,
            gameWatchTime: 0,
          };
          
          const newStudyTime = input.category === "study" 
            ? prefs.studyWatchTime + input.watchDuration 
            : prefs.studyWatchTime;
          const newGameTime = input.category === "game" 
            ? prefs.gameWatchTime + input.watchDuration 
            : prefs.gameWatchTime;
          
          await upsertCategoryPreferences(ctx.user.id, newStudyTime, newGameTime);
        }
        
        return { success: true };
      }),
    
    getHistory: protectedProcedure
      .input(z.object({ limit: z.number().optional() }))
      .query(async ({ ctx, input }) => {
        return await getWatchHistoryByUser(ctx.user.id, input.limit);
      }),
    
    addFavorite: protectedProcedure
      .input(z.object({
        videoId: z.string(),
        videoTitle: z.string().optional(),
        videoThumbnail: z.string().optional(),
        category: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await addFavorite({
          userId: ctx.user.id,
          ...input,
        });
        return { success: true };
      }),
    
    removeFavorite: protectedProcedure
      .input(z.object({ videoId: z.string() }))
      .mutation(async ({ ctx, input }) => {
        await removeFavorite(ctx.user.id, input.videoId);
        return { success: true };
      }),
    
    getFavorites: protectedProcedure.query(async ({ ctx }) => {
      return await getFavoritesByUser(ctx.user.id);
    }),
    
    isFavorite: protectedProcedure
      .input(z.object({ videoId: z.string() }))
      .query(async ({ ctx, input }) => {
        return await isFavorite(ctx.user.id, input.videoId);
      }),
  }),

  // User settings
  settings: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      return await getUserSettings(ctx.user.id);
    }),
    
    update: protectedProcedure
      .input(z.object({
        preferredQuality: z.string().optional(),
        preferredPlayMode: z.string().optional(),
        theme: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await upsertUserSettings(ctx.user.id, input);
        return { success: true };
      }),
  }),

  // Proxy-based video streaming
  proxy: router({
    getStreamUrl: protectedProcedure
      .input(z.object({ videoId: z.string(), quality: z.string().optional() }))
      .query(async ({ input }) => {
        const { videoId, quality = "720p" } = input;
        return {
          streamUrl: generateProxyStreamUrl(videoId, quality),
        };
      }),
    getVideoInfo: protectedProcedure
      .input(z.object({ videoId: z.string() }))
      .query(async ({ input }) => {
        const info = await fetchVideoInfoAlternative(input.videoId);
        return info;
      }),
  }),

  // Deployment
  deploy: router({
    generateLink: publicProcedure
      .input(z.object({
        projectName: z.string(),
        customUrl: z.string(),
        platform: z.enum(["vercel", "netlify", "render"]),
      }))
      .query(async ({ input }) => {
        try {
          const deployLink = generateCustomDeployConfig(
            input.projectName,
            input.customUrl,
            input.platform
          );
          const publicUrl = generatePublicUrl(input.customUrl, input.platform);
          return { deployLink, publicUrl, success: true };
        } catch (error) {
          return { deployLink: "", publicUrl: "", success: false };
        }
      }),
  }),

  // Direct streaming
  stream: router({
    getUrl: publicProcedure
      .input(z.object({ videoId: z.string(), quality: z.string().optional() }))
      .query(async ({ input }) => {
        const { videoId, quality = "720p" } = input;
        try {
          const streamUrl = await getStreamUrl(videoId, quality);
          return { streamUrl, success: true };
        } catch (error) {
          return { streamUrl: `https://www.youtube.com/embed/${videoId}`, success: false };
        }
      }),
  }),

  // AI recommendations based on watch history
  recommendations: router({
    getPersonalized: protectedProcedure
      .input(z.object({ maxResults: z.number().optional() }))
      .query(async ({ ctx, input }) => {
        const prefs = await getCategoryPreferences(ctx.user.id);
        const history = await getWatchHistoryByUser(ctx.user.id, 20);
        
        // Determine preferred category based on watch time
        let preferredCategory: "study" | "game" = "study";
        if (prefs && prefs.gameWatchTime > prefs.studyWatchTime) {
          preferredCategory = "game";
        }
        
        // Get recommendations for preferred category
        const recommendations = await getRecommendedVideos(
          preferredCategory,
          input.maxResults || 10
        );
        
        return {
          videos: recommendations,
          preferredCategory,
          watchStats: prefs,
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
