import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { Clock, Search } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function SearchPage() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentQuery, setCurrentQuery] = useState("");

  // Get query from URL
  const urlParams = new URLSearchParams(window.location.search);
  const initialQuery = urlParams.get("q") || "";

  // Fetch search results
  const { data: searchResults, isLoading } = trpc.youtube.search.useQuery(
    { query: currentQuery || initialQuery, maxResults: 20 },
    { enabled: !!(currentQuery || initialQuery) }
  );

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setCurrentQuery(searchQuery);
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
        <div className="container mx-auto px-4 h-16 flex items-center gap-4">
          <Button variant="ghost" onClick={() => setLocation("/home")}>
            ← 戻る
          </Button>
          <div className="flex-1 max-w-2xl">
            <div className="flex gap-2">
              <Input
                placeholder="動画を検索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                defaultValue={initialQuery}
                className="flex-1"
              />
              <Button onClick={handleSearch}>
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Search Results */}
      <main className="container mx-auto px-4 py-6 max-w-5xl">
        <div className="mb-4">
          <h1 className="text-xl font-semibold">
            {currentQuery || initialQuery ? `"${currentQuery || initialQuery}" の検索結果` : "検索"}
          </h1>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <div className="flex gap-4 p-4">
                  <div className="w-80 aspect-video bg-gray-200 animate-pulse rounded" />
                  <div className="flex-1">
                    <div className="h-5 bg-gray-200 rounded animate-pulse mb-2" />
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-2/3 mb-2" />
                    <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : searchResults && searchResults.length > 0 ? (
          <div className="space-y-4">
            {searchResults.map((video) => (
              <Card
                key={video.id}
                className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setLocation(`/watch/${video.id}`)}
              >
                <div className="flex gap-4 p-4">
                  <div className="relative w-80 aspect-video bg-gray-900 rounded overflow-hidden flex-shrink-0">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDuration(video.durationSeconds)}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg line-clamp-2 mb-2">{video.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{video.channelTitle}</p>
                    <p className="text-sm text-gray-500 line-clamp-2">{video.description}</p>
                    <div className="flex gap-4 mt-2 text-xs text-gray-500">
                      <span>{parseInt(video.viewCount).toLocaleString()} 回視聴</span>
                      <span>{new Date(video.publishedAt).toLocaleDateString("ja-JP")}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">検索結果が見つかりませんでした</p>
          </div>
        )}
      </main>
    </div>
  );
}
