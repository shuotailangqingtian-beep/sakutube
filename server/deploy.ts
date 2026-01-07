/**
 * ワンクリックデプロイ機能
 * Vercel、Netlify、Renderへのデプロイリンクを生成
 */

export interface DeployConfig {
  projectName: string;
  customUrl?: string;
  repoUrl: string;
  platform: "vercel" | "netlify" | "render";
}

/**
 * Vercelへのデプロイリンクを生成
 */
export function generateVercelDeployLink(config: DeployConfig): string {
  const params = new URLSearchParams({
    repository: config.repoUrl,
    projectName: config.projectName,
  });

  if (config.customUrl) {
    params.append("customUrl", config.customUrl);
  }

  return `https://vercel.com/new/clone?${params.toString()}`;
}

/**
 * Netlifyへのデプロイリンクを生成
 */
export function generateNetlifyDeployLink(config: DeployConfig): string {
  const params = new URLSearchParams({
    repository: config.repoUrl,
    stack: "cms",
  });

  return `https://app.netlify.com/start/deploy?repository=${config.repoUrl}`;
}

/**
 * Renderへのデプロイリンクを生成
 */
export function generateRenderDeployLink(config: DeployConfig): string {
  const params = new URLSearchParams({
    repo: config.repoUrl,
  });

  return `https://render.com/deploy?repo=${config.repoUrl}`;
}

/**
 * 独自URLでのデプロイ設定を生成
 */
export function generateCustomDeployConfig(
  projectName: string,
  customUrl: string,
  platform: "vercel" | "netlify" | "render"
): string {
  // 独自URLの検証
  const urlPattern = /^[a-z0-9-]+$/i;
  if (!urlPattern.test(customUrl)) {
    throw new Error("Invalid custom URL. Use only alphanumeric characters and hyphens.");
  }

  const config: DeployConfig = {
    projectName,
    customUrl,
    repoUrl: "https://github.com/shuotailangqingtian-beep/sakutube.git",
    platform,
  };

  switch (platform) {
    case "vercel":
      return generateVercelDeployLink(config);
    case "netlify":
      return generateNetlifyDeployLink(config);
    case "render":
      return generateRenderDeployLink(config);
    default:
      throw new Error("Unsupported platform");
  }
}

/**
 * デプロイ完了後の公開URLを生成
 */
export function generatePublicUrl(customUrl: string, platform: "vercel" | "netlify" | "render"): string {
  switch (platform) {
    case "vercel":
      return `https://${customUrl}.vercel.app`;
    case "netlify":
      return `https://${customUrl}.netlify.app`;
    case "render":
      return `https://${customUrl}.onrender.com`;
    default:
      throw new Error("Unsupported platform");
  }
}
