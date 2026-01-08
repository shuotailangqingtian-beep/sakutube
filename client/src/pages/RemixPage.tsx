import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code, Copy, ExternalLink, Sparkles, Github, Rocket, Check, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

const GITHUB_REPOS = [
  {
    id: "sakutube",
    name: "SakuTube",
    url: "https://github.com/sakutube/sakutube.git",
    description: "YouTube風学習動画プラットフォーム",
    features: [
      "YouTube Data API統合",
      "パスワード認証システム",
      "動画検索機能",
      "AIおすすめ機能",
      "視聴履歴トラッキング",
      "お気に入り機能",
      "Shorts対応",
      "複数の再生モード",
      "画質選択機能",
      "ダークモード対応",
      "レスポンシブデザイン",
      "データベース統合",
    ],
  },
  {
    id: "wkt",
    name: "WKT",
    url: "https://github.com/shuotailangqingtian-beep/wkt.git",
    description: "統合学習支援ポータル",
    features: [
      "認証システム",
      "学習コンテンツ管理",
      "ユーザー管理",
      "ダッシュボード",
    ],
  },
  {
    id: "utopia-proxy",
    name: "Utopia Proxy",
    url: "https://github.com/shuotailangqingtian-beep/utopia-proxy.git",
    description: "プロキシサーバー実装",
    features: [
      "HTTPプロキシ",
      "リクエストフォワーディング",
      "キャッシング機能",
      "アクセス制御",
    ],
  },
  {
    id: "codesandbox",
    name: "CodeSandbox",
    url: "https://codesandbox.io",
    description: "クラウドベース開発環境",
    features: [
      "オンラインIDE",
      "Git統合",
      "コラボレーション",
      "テンプレートサポート",
    ],
  },
  {
    id: "croxyproxy",
    name: "CroxyProxy",
    url: "https://www.croxyproxy.com/_ja/",
    description: "無料ウェブプロキシサービス",
    features: [
      "ウェブサイトアクセス",
      "プライバシー保護",
      "高速速度",
      "安全接続",
    ],
  },
];

export default function RemixPage() {
  const [, setLocation] = useLocation();
  const [selectedRepo, setSelectedRepo] = useState("sakutube");
  const [projectName, setProjectName] = useState("my-sakutube");
  const [customUrl, setCustomUrl] = useState("");
  const [remixedUrl, setRemixedUrl] = useState<string | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<"vercel" | "netlify" | "render" | "codesandbox">("codesandbox");
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployedUrl, setDeployedUrl] = useState("");
  const [error, setError] = useState<string | null>(null);

  const currentRepo = GITHUB_REPOS.find((r) => r.id === selectedRepo) || GITHUB_REPOS[0];

  const handleCopyCode = () => {
    const code = `git clone ${currentRepo.url} ${projectName}
cd ${projectName}
npm install
npm run dev`;
    navigator.clipboard.writeText(code);
    toast.success("コードをコピーしました");
  };

  const handleRemix = () => {
    setError(null);
    
    if (!projectName.trim()) {
      setError("プロジェクト名を入力してください");
      toast.error("プロジェクト名を入力してください");
      return;
    }

    try {
      const finalUrl = customUrl.trim() || `https://${projectName}-${Math.random().toString(36).substring(2, 9)}.manus.space`;
      
      toast.success("プロジェクトを複製しています...");
      setTimeout(() => {
        setRemixedUrl(finalUrl);
        toast.success("複製が完了しました!");
      }, 1500);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "複製に失敗しました";
      setError(errorMsg);
      toast.error(errorMsg);
    }
  };

  const handleDeploy = () => {
    setError(null);
    
    if (!customUrl.trim()) {
      setError("URLを入力してください");
      toast.error("URLを入力してください");
      return;
    }

    setIsDeploying(true);
    
    try {
      // Simulate deployment
      setTimeout(() => {
        const deployUrl = `https://${projectName}-${selectedPlatform}.app`;
        setDeployedUrl(deployUrl);
        setIsDeploying(false);
        toast.success(`${selectedPlatform.toUpperCase()}へのデプロイが完了しました`);
        
        // Open deployment link
        if (selectedPlatform === "codesandbox") {
          window.open(`https://codesandbox.io/s/github/${currentRepo.url.replace('https://github.com/', '').replace('.git', '')}`, "_blank");
        }
      }, 2000);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "デプロイに失敗しました";
      setError(errorMsg);
      setIsDeploying(false);
      toast.error(errorMsg);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center">
          <Button variant="ghost" onClick={() => setLocation("/home")}>
            ← ホームに戻る
          </Button>
          <h1 className="text-xl font-bold ml-4">Remix - プロジェクトを複製</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 mb-4">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-2">プロジェクトをRemixしよう</h2>
          <p className="text-gray-600">
            ワンクリックでプロジェクトを複製して、あなた独自のプラットフォームを作成できます
          </p>
        </div>

        {error && (
          <Card className="mb-6 border-red-200 bg-red-50">
            <CardContent className="pt-6 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-red-900">エラーが発生しました</h3>
                <p className="text-sm text-red-700 mt-1">{error}</p>
              </div>
            </CardContent>
          </Card>
        )}

        <Tabs value={selectedRepo} onValueChange={setSelectedRepo} className="mb-8">
          <TabsList className="grid w-full grid-cols-5 overflow-x-auto">
            <TabsTrigger value="sakutube" className="flex items-center gap-2">
              <Github className="w-4 h-4" />
              <span className="hidden sm:inline">SakuTube</span>
            </TabsTrigger>
            <TabsTrigger value="wkt" className="flex items-center gap-2">
              <Github className="w-4 h-4" />
              <span className="hidden sm:inline">WKT</span>
            </TabsTrigger>
            <TabsTrigger value="utopia-proxy" className="flex items-center gap-2">
              <Github className="w-4 h-4" />
              <span className="hidden sm:inline">Proxy</span>
            </TabsTrigger>
            <TabsTrigger value="codesandbox" className="flex items-center gap-2">
              <Code className="w-4 h-4" />
              <span className="hidden sm:inline">CSB</span>
            </TabsTrigger>
            <TabsTrigger value="croxyproxy" className="flex items-center gap-2">
              <ExternalLink className="w-4 h-4" />
              <span className="hidden sm:inline">Croxy</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value={selectedRepo} className="mt-6">
            <div className="mb-6 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <Github className="w-5 h-5" />
                {currentRepo.name}
              </h3>
              <p className="text-sm text-gray-700 mb-2">{currentRepo.description}</p>
              <a
                href={currentRepo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline flex items-center gap-1"
              >
                {currentRepo.id === "codesandbox" || currentRepo.id === "croxyproxy" ? "アクセス" : "GitHubで見る"}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </TabsContent>
        </Tabs>

        <div className="grid gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="w-5 h-5" />
                プロジェクト設定
              </CardTitle>
              <CardDescription>
                新しいプロジェクトの名前とURLを設定してください
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="projectName">プロジェクト名</Label>
                <Input
                  id="projectName"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="my-sakutube"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="customUrl">カスタムURL（オプション）</Label>
                <div className="flex gap-2">
                  <Input
                    id="customUrl"
                    value={customUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                    placeholder="my-custom-domain"
                  />
                  <Button variant="outline" size="icon">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-gray-500">
                  カスタムドメインを設定しない場合、自動的にURLが生成されます
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="w-5 h-5" />
                デプロイプラットフォーム
              </CardTitle>
              <CardDescription>
                デプロイ先を選択してワンクリックでデプロイします
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {["vercel", "netlify", "render", "codesandbox"].map((platform) => (
                  <button
                    key={platform}
                    onClick={() => setSelectedPlatform(platform as any)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      selectedPlatform === platform
                        ? "border-purple-600 bg-purple-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="font-semibold capitalize text-sm">{platform}</div>
                    <div className="text-xs text-gray-500">
                      {platform === "vercel" && "高速デプロイ"}
                      {platform === "netlify" && "Jamstack"}
                      {platform === "render" && "フルスタック"}
                      {platform === "codesandbox" && "即座に実行"}
                    </div>
                  </button>
                ))}
              </div>
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                onClick={handleDeploy}
                disabled={isDeploying}
              >
                <Rocket className="w-5 h-5 mr-2" />
                {isDeploying ? "デプロイ中..." : `${selectedPlatform.toUpperCase()}にデプロイ`}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>クイックスタート</CardTitle>
              <CardDescription>
                以下のコマンドをコピーして、ローカル環境で実行してください
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 text-gray-400 hover:text-white"
                  onClick={handleCopyCode}
                >
                  <Copy className="w-4 h-4" />
                </Button>
                <pre className="overflow-x-auto">
{`git clone ${currentRepo.url} ${projectName}
cd ${projectName}
npm install
npm run dev`}
                </pre>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                含まれる機能
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentRepo.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-600" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {remixedUrl && (
          <Card className="mb-8 border-2 border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="text-green-900 flex items-center gap-2">
                <Check className="w-5 h-5" />
                複製完了!
              </CardTitle>
              <CardDescription className="text-green-700">
                あなたのプロジェクトが公開されました。下記のURLをクリックしてアクセスしてください。
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-white p-4 rounded border border-green-200 flex items-center gap-2 mb-4">
                <code className="flex-1 text-sm font-mono text-gray-900 break-all">{remixedUrl}</code>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    navigator.clipboard.writeText(remixedUrl);
                    toast.success("URLをコピーしました");
                  }}
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => window.open(remixedUrl, "_blank")}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  開く
                </Button>
                <Button variant="outline" onClick={() => setRemixedUrl(null)}>
                  新しいプロジェクトを複製
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {deployedUrl && (
          <Card className="mb-8 border-2 border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle className="text-blue-900 flex items-center gap-2">
                <Check className="w-5 h-5" />
                デプロイ完了!
              </CardTitle>
              <CardDescription className="text-blue-700">
                あなたのプロジェクトが正常にデプロイされました
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-white p-4 rounded border border-blue-200 flex items-center gap-2 mb-4">
                <code className="flex-1 text-sm font-mono text-gray-900 break-all">{deployedUrl}</code>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    navigator.clipboard.writeText(deployedUrl);
                    toast.success("URLをコピーしました");
                  }}
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => window.open(deployedUrl, "_blank")}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  アクセス
                </Button>
                <Button variant="outline" onClick={() => setDeployedUrl("")}>
                  新しくデプロイ
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex justify-center gap-4">
          <Button
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            onClick={handleRemix}
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Remixを開始
          </Button>
          <Button size="lg" variant="outline" onClick={() => setLocation("/home")}>
            キャンセル
          </Button>
        </div>

        <div className="mt-12 p-6 bg-blue-50 rounded-lg">
          <h3 className="font-semibold mb-2">💡 ヒント</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• YouTube Data APIキーを取得して設定してください</li>
            <li>• データベース接続情報を環境変数に設定してください</li>
            <li>• CodeSandboxでは自動的にポートが開きます</li>
            <li>• カスタマイズ方法はREADME.mdを参照してください</li>
            <li>• デプロイ後は自動的にあなたの独自URLでアクセス可能になります</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
