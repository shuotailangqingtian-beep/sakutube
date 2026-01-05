import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { ChevronDown, ChevronUp, Heart, Share2, ThumbsUp, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";

type PlayMode = "embed" | "stream" | "noCookie" | "proxy" | "direct";
type Quality = "8k" | "4k" | "1080p" | "720p" | "360p";

export default function ShortsPage() {
  const [, setLocation] = useLocation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playMode, setPlayMode] = useState<PlayMode>("embed");
  const [quality, setQuality] = useState<Quality>("720p");
  const [showControls, setShowControls] = useState(false);

  // Fetch shorts videos (videos under 60 seconds)
  const { data: videos } = trpc.youtube.search.useQuery({
    query: "shorts",
    maxResults: 20,
  });

  // Filter for short videos (under 60 seconds)
  const shortsVideos = videos?.filter((v) => v.durationSeconds < 60) || [];
  const currentVideo = shortsVideos[currentIndex];

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        handlePrevious();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, shortsVideos.length]);

  // Handle touch swipe
  useEffect(() => {
    let touchStartY = 0;
    let touchEndY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndY = e.changedTouches[0].clientY;
      const diff = touchStartY - touchEndY;

      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          handleNext();
        } else {
          handlePrevious();
        }
      }
    };

    window.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchend", handleTouchEnd);

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [currentIndex, shortsVideos.length]);

  const handleNext = () => {
    if (currentIndex < shortsVideos.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const getEmbedUrl = (videoId: string) => {
    switch (playMode) {
      case "embed":
        return `https://www.youtube.com/embed/${videoId}?autoplay=1&quality=${quality}`;
      case "noCookie":
        return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&quality=${quality}`;
      case "stream":
        return `https://www.youtube.com/embed/${videoId}?autoplay=1&quality=${quality}`;
      case "proxy":
        return `/api/proxy/stream/${videoId}?quality=${quality}&autoplay=1`;
      case "direct":
        return `/api/stream/${videoId}?quality=${quality}&autoplay=1`;
      default:
        return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    }
  };

  if (!currentVideo) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="text-white text-center">
          <p className="mb-4">Shorts動画を読み込んでいます...</p>
          <Button onClick={() => setLocation("/home")} variant="outline">
            ホームに戻る
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-black relative overflow-hidden">
      {/* Close Button */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-4 left-4 z-50 text-white hover:bg-white/20"
        onClick={() => setLocation("/home")}
      >
        <X className="w-6 h-6" />
      </Button>

      {/* Settings Button */}
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-4 right-4 z-50 text-white hover:bg-white/20"
        onClick={() => setShowControls(!showControls)}
      >
        設定
      </Button>

      {/* Controls Panel */}
      {showControls && (
        <div className="absolute top-16 right-4 z-50 bg-black/90 p-4 rounded-lg space-y-4 w-64">
          <div>
            <label className="text-white text-sm mb-2 block">再生方法</label>
            <Tabs value={playMode} onValueChange={(v) => setPlayMode(v as PlayMode)}>
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="embed">埋込</TabsTrigger>
                <TabsTrigger value="stream">配信</TabsTrigger>
                <TabsTrigger value="noCookie">NC</TabsTrigger>
                <TabsTrigger value="proxy">プロキシ</TabsTrigger>
                <TabsTrigger value="direct">Direct</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <div>
            <label className="text-white text-sm mb-2 block">画質</label>
            <Select value={quality} onValueChange={(v) => setQuality(v as Quality)}>
              <SelectTrigger className="bg-white">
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
      )}

      {/* Video Container */}
      <div className="h-full flex items-center justify-center">
        <div className="relative w-full max-w-md h-full">
          <iframe
            key={currentVideo.id}
            src={getEmbedUrl(currentVideo.id)}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />

          {/* Video Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <h3 className="text-white font-semibold mb-1 line-clamp-2">{currentVideo.title}</h3>
            <p className="text-white/80 text-sm">{currentVideo.channelTitle}</p>
          </div>

          {/* Action Buttons */}
          <div className="absolute right-4 bottom-20 flex flex-col gap-6">
            <button className="flex flex-col items-center text-white">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-1">
                <ThumbsUp className="w-6 h-6" />
              </div>
              <span className="text-xs">{parseInt(currentVideo.likeCount).toLocaleString()}</span>
            </button>
            <button className="flex flex-col items-center text-white">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-1">
                <Heart className="w-6 h-6" />
              </div>
              <span className="text-xs">保存</span>
            </button>
            <button className="flex flex-col items-center text-white">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-1">
                <Share2 className="w-6 h-6" />
              </div>
              <span className="text-xs">共有</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-8 flex flex-col gap-4 z-40">
        {currentIndex > 0 && (
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full bg-white/20 text-white hover:bg-white/30"
            onClick={handlePrevious}
          >
            <ChevronUp className="w-6 h-6" />
          </Button>
        )}
        {currentIndex < shortsVideos.length - 1 && (
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full bg-white/20 text-white hover:bg-white/30"
            onClick={handleNext}
          >
            <ChevronDown className="w-6 h-6" />
          </Button>
        )}
      </div>

      {/* Progress Indicator */}
      <div className="absolute top-20 left-4 text-white text-sm">
        {currentIndex + 1} / {shortsVideos.length}
      </div>
    </div>
  );
}
