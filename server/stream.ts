import axios from "axios";

/**
 * ストリーミング用のヘルパー関数
 * YouTube動画のストリームURLを取得する
 */
export async function getStreamUrl(videoId: string, quality: string = "720p"): Promise<string> {
  try {
    // Invidious APIを使用してストリームURLを取得
    // これはプライバシー重視のYouTube代替APIです
    const invidiousInstance = "https://invidious.io";
    const response = await axios.get(`${invidiousInstance}/api/v1/videos/${videoId}`, {
      timeout: 10000,
    });

    const videoData = response.data;

    // 指定された画質に最も近いフォーマットを選択
    const formatUrl = selectBestFormat(videoData.formatStreams, quality);

    if (!formatUrl) {
      throw new Error("No suitable format found");
    }

    return formatUrl;
  } catch (error) {
    console.error("[Stream] Error getting stream URL:", error);
    // フォールバック: YouTube公式の埋め込みプレイヤーを使用
    return `https://www.youtube.com/embed/${videoId}`;
  }
}

/**
 * 指定された画質に最も近いフォーマットを選択
 */
function selectBestFormat(
  formatStreams: Array<{ qualityLabel?: string; url?: string }>,
  targetQuality: string
): string | null {
  if (!formatStreams || formatStreams.length === 0) {
    return null;
  }

  // 画質の優先順位を定義
  const qualityOrder: Record<string, number> = {
    "8k": 2160,
    "4k": 2160,
    "1080p": 1080,
    "720p": 720,
    "360p": 360,
  };

  const targetHeight = qualityOrder[targetQuality] || 720;

  // 指定された画質以下で最も高い画質を選択
  let bestFormat = formatStreams[0];
  let bestDiff = Math.abs(parseInt(bestFormat.qualityLabel || "720") - targetHeight);

  for (const format of formatStreams) {
    const height = parseInt(format.qualityLabel || "720");
    const diff = Math.abs(height - targetHeight);

    if (diff < bestDiff && height <= targetHeight) {
      bestFormat = format;
      bestDiff = diff;
    }
  }

  return bestFormat?.url || null;
}

/**
 * プロキシ経由でストリームを取得
 */
export async function getProxyStream(videoId: string, quality: string = "720p"): Promise<string> {
  try {
    // coproxy.ioを使用してプロキシ経由でストリームを取得
    const proxyUrl = `https://coproxy.io/youtube/watch?v=${videoId}`;
    return proxyUrl;
  } catch (error) {
    console.error("[Proxy Stream] Error:", error);
    return `https://www.youtube.com/embed/${videoId}`;
  }
}
