import { z } from "zod";

/**
 * 動画ダウンロード用のヘルパー関数
 * YouTube Data APIから動画情報を取得し、ダウンロード用のメタデータを生成
 */

export const downloadQualitySchema = z.enum(["8k", "4k", "1080p", "720p", "360p"]);
export type DownloadQuality = z.infer<typeof downloadQualitySchema>;

export interface VideoDownloadInfo {
  videoId: string;
  title: string;
  quality: DownloadQuality;
  fileSize: string;
  duration: number;
  downloadUrl: string;
}

/**
 * 画質に応じたファイルサイズの推定
 */
export function estimateFileSize(quality: DownloadQuality, durationSeconds: number): string {
  // 1分あたりのビットレート（Mbps）
  const bitrates: Record<DownloadQuality, number> = {
    "8k": 50,
    "4k": 25,
    "1080p": 10,
    "720p": 5,
    "360p": 2,
  };

  const bitrate = bitrates[quality];
  const durationMinutes = durationSeconds / 60;
  const fileSizeMB = (bitrate * durationMinutes * 60) / 8;

  if (fileSizeMB > 1024) {
    return `${(fileSizeMB / 1024).toFixed(2)} GB`;
  }
  return `${fileSizeMB.toFixed(2)} MB`;
}

/**
 * ダウンロードURLを生成
 * 実装時にはyt-dlpやInvidiousなどのサービスを使用
 */
export function generateDownloadUrl(
  videoId: string,
  quality: DownloadQuality
): string {
  // プロキシサーバー経由でダウンロード
  // 実装例：https://your-proxy-server.com/download?videoId={videoId}&quality={quality}
  return `/api/download/${videoId}?quality=${quality}`;
}

/**
 * ダウンロード情報を生成
 */
export async function getVideoDownloadInfo(
  videoId: string,
  title: string,
  durationSeconds: number,
  quality: DownloadQuality
): Promise<VideoDownloadInfo> {
  return {
    videoId,
    title,
    quality,
    fileSize: estimateFileSize(quality, durationSeconds),
    duration: durationSeconds,
    downloadUrl: generateDownloadUrl(videoId, quality),
  };
}
