import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePasswordAuth } from "@/contexts/PasswordAuthContext";
import { trpc } from "@/lib/trpc";
import { BookOpen, Clock, Gamepad2, Heart, History, LogOut, Menu, Search, Sparkles, Video, PlaySquare, Code, Key } from "lucide-react";
import { ApiKeyDialog } from "@/components/ApiKeyDialog";
import { useApiKey } from "@/contexts/ApiKeyContext";
import { useState } from "react";
import { useLocation } from "wouter";

export default function HomePage() {
  const { logout: passwordLogout } = usePasswordAuth();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"study" | "game">("study");
  const [apiKeyDialogOpen, setApiKeyDialogOpen] = useState(false);
  const { hasApiKey } = useApiKey();

  // Fetch recommended videos for active category
  const { data: recommendedVideos, isLoading: loadingRecommended } = trpc.youtube.getRecommended.useQuery({
    category: activeCategory,
    maxResults: 12,
  });

  const handleLogout = () => {
    passwordLogout();
    setLocation("/");
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setLocation(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
    return `${minutes}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Button variant="ghost" size="icon">
              <Menu className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              <Video className="w-6 h-6 text-blue-600" />
              <h1 className="text-xl font-bold">SakuTube</h1>
            </div>
          </div>

          <div className="flex-1 max-w-2xl mx-8">
            <div className="flex gap-2">
              <Input
                placeholder="動画を検索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="flex-1"
              />
              <Button onClick={handleSearch}>
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button 
              variant={hasApiKey ? "default" : "outline"} 
              size="icon" 
              onClick={() => setApiKeyDialogOpen(true)} 
              title="APIキー設定"
            >
              <Key className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setLocation("/shorts")} title="Shorts">
              <PlaySquare className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setLocation("/history")} title="履歴">
              <History className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setLocation("/remix")} title="Remix">
              <Code className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleLogout} title="ログアウト">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Category Tabs */}
        <Tabs value={activeCategory} onValueChange={(v) => setActiveCategory(v as "study" | "game")} className="mb-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="study" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              勉強
            </TabsTrigger>
            <TabsTrigger value="game" className="flex items-center gap-2">
              <Gamepad2 className="w-4 h-4" />
              ゲーム
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* AI Recommended Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <h2 className="text-xl font-semibold">AIおすすめ</h2>
          </div>

          {loadingRecommended ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <div className="aspect-video bg-gray-200 animate-pulse" />
                  <CardContent className="p-3">
                    <div className="h-4 bg-gray-200 rounded animate-pulse mb-2" />
                    <div className="h-3 bg-gray-200 rounded animate-pulse w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {recommendedVideos?.map((video) => (
                <Card
                  key={video.id}
                  className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setLocation(`/watch/${video.id}`)}
                >
                  <div className="relative aspect-video bg-gray-900">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDuration(video.durationSeconds)}
                    </div>
                    <div className="absolute top-2 left-2 bg-purple-600 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      AI
                    </div>
                  </div>
                  <CardContent className="p-3">
                    <h3 className="font-medium text-sm line-clamp-2 mb-1">{video.title}</h3>
                    <p className="text-xs text-gray-600">{video.channelTitle}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      <ApiKeyDialog open={apiKeyDialogOpen} onOpenChange={setApiKeyDialogOpen} />
    </div>
  );
}
