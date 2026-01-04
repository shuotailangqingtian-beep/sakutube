import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { Clock, Heart } from "lucide-react";
import { useLocation } from "wouter";

export default function HistoryPage() {
  const [, setLocation] = useLocation();

  const { data: history, isLoading: loadingHistory } = trpc.history.getHistory.useQuery({ limit: 50 });
  const { data: favorites, isLoading: loadingFavorites } = trpc.history.getFavorites.useQuery();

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
      <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center">
          <Button variant="ghost" onClick={() => setLocation("/home")}>
            ← ホームに戻る
          </Button>
          <h1 className="text-xl font-bold ml-4">ライブラリ</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <Tabs defaultValue="history">
          <TabsList className="mb-6">
            <TabsTrigger value="history" className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              視聴履歴
            </TabsTrigger>
            <TabsTrigger value="favorites" className="flex items-center gap-2">
              <Heart className="w-4 h-4" />
              お気に入り
            </TabsTrigger>
          </TabsList>

          <TabsContent value="history">
            {loadingHistory ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="flex gap-4 p-4">
                      <div className="w-60 aspect-video bg-gray-200 animate-pulse rounded" />
                      <div className="flex-1">
                        <div className="h-5 bg-gray-200 rounded animate-pulse mb-2" />
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-2/3" />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : history && history.length > 0 ? (
              <div className="space-y-4">
                {history.map((item) => (
                  <Card
                    key={item.id}
                    className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => setLocation(`/watch/${item.videoId}`)}
                  >
                    <div className="flex gap-4 p-4">
                      <div className="relative w-60 aspect-video bg-gray-900 rounded overflow-hidden flex-shrink-0">
                        <img
                          src={item.videoThumbnail || ""}
                          alt={item.videoTitle || ""}
                          className="w-full h-full object-cover"
                        />
                        {item.videoDuration && (
                          <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatDuration(item.videoDuration)}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-lg line-clamp-2 mb-2">{item.videoTitle}</h3>
                        <p className="text-sm text-gray-600 mb-2">
                          視聴日時: {new Date(item.watchedAt).toLocaleString("ja-JP")}
                        </p>
                        {item.category && (
                          <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                            {item.category === "study" ? "勉強" : "ゲーム"}
                          </span>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">視聴履歴がありません</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="favorites">
            {loadingFavorites ? (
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
            ) : favorites && favorites.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {favorites.map((item) => (
                  <Card
                    key={item.id}
                    className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => setLocation(`/watch/${item.videoId}`)}
                  >
                    <div className="relative aspect-video bg-gray-900">
                      <img
                        src={item.videoThumbnail || ""}
                        alt={item.videoTitle || ""}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full">
                        <Heart className="w-4 h-4 fill-current" />
                      </div>
                    </div>
                    <CardContent className="p-3">
                      <h3 className="font-medium text-sm line-clamp-2 mb-1">{item.videoTitle}</h3>
                      <p className="text-xs text-gray-600">
                        {new Date(item.createdAt).toLocaleDateString("ja-JP")}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">お気に入りがありません</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
