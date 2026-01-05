import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Heart, Share2, ThumbsUp, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useRoute } from "wouter";
import { toast } from "sonner";

type PlayMode = "embed" | "stream" | "noCookie" | "proxy" | "direct";
type Quality = "8k" | "4k" | "1080p" | "720p" | "360p";
type DownloadQuality = "8k" | "4k" | "1080p" | "720p" | "360p";

export default function WatchPage() {
  const [, params] = useRoute("/watch/:videoId");
  const videoId = params?.videoId || "";
  const [, setLocation] = useLocation();
  
  const [playMode, setPlayMode] = useState<PlayMode>("embed");
  const [quality, setQuality] = useState<Quality>("720p");
  const [downloadQuality, setDownloadQuality] = useState<DownloadQuality>("720p");
  const [downloadFormat, setDownloadFormat] = useState<"mp4" | "mp3">("mp4");
  const [isDownloading, setIsDownloading] = useState(false);
  const [watchStartTime] = useState(Date.now());
  
  const { user } = useAuth();
  const utils = trpc.useUtils();

  // Fetch video details
  const { data: video, isLoading } = trpc.youtube.getVideoById.useQuery({ videoId });
  
  // Check if favorited
  const { data: isFavorited } = trpc.history.isFavorite.useQuery(
    { videoId },
    { enabled: !!user }
  );

  // Mutations
  const addWatchMutation = trpc.history.addWatch.useMutation();
  const addFavoriteMutation = trpc.history.addFavorite.useMutation({
    onSuccess: () => {
      utils.history.isFavorite.invalidate({ videoId });
    },
  });
  const removeFavoriteMutation = trpc.history.removeFavorite.useMutation({
    onSuccess: () => {
      utils.history.isFavorite.invalidate({ videoId });
    },
  });

  // Record watch history on unmount
  useEffect(() => {
    return () => {
      if (user && video) {
        const watchDuration = Math.floor((Date.now() - watchStartTime) / 1000);
        addWatchMutation.mutate({
          videoId: video.id,
          videoTitle: video.title,
          videoThumbnail: video.thumbnail,
          videoDuration: video.durationSeconds,
          watchDuration,
        });
      }
    };
  }, [user, video, watchStartTime]);

  const handleToggleFavorite = () => {
    if (!user || !video) return;
    
    if (isFavorited) {
      removeFavoriteMutation.mutate({ videoId });
    } else {
      addFavoriteMutation.mutate({
        videoId: video.id,
        videoTitle: video.title,
        videoThumbnail: video.thumbnail,
      });
    }
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const downloadUrl = `/api/download/${videoId}?quality=${downloadQuality}&format=${downloadFormat}`;
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `${video?.title || "video"}-${downloadQuality}.${downloadFormat}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success(`${downloadFormat.toUpperCase()}ダウンロードを開始しました`);
    } catch (error) {
      toast.error("ダウンロードに失敗しました");
    } finally {
      setIsDownloading(false);
    }
  };

  // Fetch proxy stream URL
  const { data: proxyStreamData } = trpc.proxy.getStreamUrl.useQuery(
    { videoId, quality },
    { enabled: playMode === "proxy" }
  );

  const getEmbedUrl = () => {
    switch (playMode) {
      case "embed":
        return `https://www.youtube.com/embed/${videoId}?quality=${quality}`;
      case "noCookie":
        return `https://www.youtube-nocookie.com/embed/${videoId}?quality=${quality}`;
      case "stream":
        // In a real implementation, this would connect to a streaming server
        return `https://www.youtube.com/embed/${videoId}?quality=${quality}`;
      case "proxy":
        return proxyStreamData?.streamUrl || `https://www.youtube.com/embed/${videoId}`;
      case "direct":
        return `/api/stream/${videoId}?quality=${quality}`;
      default:
        return `https://www.youtube.com/embed/${videoId}`;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">動画を読み込んでいます...</p>
        </div>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">動画が見つかりませんでした</p>
          <Button onClick={() => setLocation("/home")}>ホームに戻る</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Video Section */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden mb-4">
              <div className="aspect-video bg-black">
                {playMode === "direct" ? (
                  <video
                    src={getEmbedUrl()}
                    className="w-full h-full"
                    controls
                    autoPlay
                  />
                ) : (
                  <iframe
                    src={getEmbedUrl()}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
            </Card>

            {/* Video Controls */}
            <div className="flex gap-4 mb-4">
              <div className="flex-1">
                <label className="text-sm font-medium mb-2 block">再生方法</label>
                <Tabs value={playMode} onValueChange={(v) => setPlayMode(v as PlayMode)}>
                  <TabsList className="grid w-full grid-cols-5">
                    <TabsTrigger value="embed">埋め込み</TabsTrigger>
                    <TabsTrigger value="stream">ストリーム</TabsTrigger>
                    <TabsTrigger value="noCookie">noCookie</TabsTrigger>
                    <TabsTrigger value="proxy">プロキシ</TabsTrigger>
                    <TabsTrigger value="direct">Direct</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <div className="flex-1">
                <label className="text-sm font-medium mb-2 block">画質</label>
                <Select value={quality} onValueChange={(v) => setQuality(v as Quality)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="8k">8K</SelectItem>
                    <SelectItem value="4k">4K</SelectItem>
                    <SelectItem value="1080p">1080p</SelectItem>
                    <SelectItem value="720p">720p</SelectItem>
                    <SelectItem value="360p">360p</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Video Info */}
            <Card>
              <CardContent className="p-4">
                <h1 className="text-xl font-bold mb-2">{video.title}</h1>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-gray-600">{video.channelTitle}</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <ThumbsUp className="w-4 h-4 mr-2" />
                      {parseInt(video.likeCount).toLocaleString()}
                    </Button>
                    <Button 
                      variant={isFavorited ? "default" : "outline"} 
                      size="sm"
                      onClick={handleToggleFavorite}
                      disabled={!user}
                    >
                      <Heart className={`w-4 h-4 mr-2 ${isFavorited ? "fill-current" : ""}`} />
                      {isFavorited ? "お気に入り済み" : "お気に入り"}
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="w-4 h-4 mr-2" />
                      共有
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={handleDownload}
                      disabled={isDownloading}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      DL
                    </Button>
                  </div>
                </div>

                {/* Download Quality and Format Selector */}
                <div className="mt-4 p-4 bg-blue-50 rounded-lg space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium mb-2 block">DL画質</label>
                      <Select value={downloadQuality} onValueChange={(v) => setDownloadQuality(v as DownloadQuality)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="8k">8K</SelectItem>
                          <SelectItem value="4k">4K</SelectItem>
                          <SelectItem value="1080p">1080p</SelectItem>
                          <SelectItem value="720p">720p</SelectItem>
                          <SelectItem value="360p">360p</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">DL形式</label>
                      <Select value={downloadFormat} onValueChange={(v) => setDownloadFormat(v as "mp4" | "mp3")}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mp4">MP4</SelectItem>
                          <SelectItem value="mp3">MP3</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 bg-white p-2 rounded border border-gray-200">
                    ⚠️ 著作権法に基づいて、個人利用のみです。
                  </p>
                </div>

                <div className="bg-gray-100 p-4 rounded-lg">
                  <p className="text-sm whitespace-pre-wrap">{video.description}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Related Videos */}
          <div className="lg:col-span-1">
            <h2 className="font-semibold mb-4">関連動画</h2>
            <div className="space-y-3">
              {/* Placeholder for related videos */}
              <p className="text-sm text-gray-500">関連動画を読み込んでいます...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
