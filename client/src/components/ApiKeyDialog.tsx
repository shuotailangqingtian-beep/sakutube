import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useApiKey } from "@/contexts/ApiKeyContext";
import { Key, ExternalLink } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface ApiKeyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ApiKeyDialog({ open, onOpenChange }: ApiKeyDialogProps) {
  const { apiKey, setApiKey } = useApiKey();
  const [tempKey, setTempKey] = useState(apiKey || "");
  const [showKey, setShowKey] = useState(false);

  const handleSave = () => {
    if (tempKey.trim()) {
      setApiKey(tempKey);
      toast.success("APIキーを保存しました");
      onOpenChange(false);
    } else {
      toast.error("APIキーを入力してください");
    }
  };

  const handleClear = () => {
    setApiKey(null);
    setTempKey("");
    toast.success("APIキーをクリアしました");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Key className="w-5 h-5" />
            YouTube Data APIキー設定
          </DialogTitle>
          <DialogDescription>
            YouTube Data APIキーを入力してください。キーはブラウザのローカルストレージに保存され、サーバーには送信されません。
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label htmlFor="api-key" className="mb-2 block">
              APIキー
            </Label>
            <div className="flex gap-2">
              <Input
                id="api-key"
                type={showKey ? "text" : "password"}
                value={tempKey}
                onChange={(e) => setTempKey(e.target.value)}
                placeholder="AIzaSy..."
                className="flex-1"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => setShowKey(!showKey)}
              >
                {showKey ? "隠す" : "表示"}
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              APIキーはこのブラウザのみに保存され、サーバーには送信されません。
            </p>
          </div>

          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-sm text-blue-900 mb-2">
              APIキーの取得方法:
            </p>
            <ol className="text-xs text-blue-800 space-y-1 list-decimal list-inside">
              <li>
                <a
                  href="https://console.cloud.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline flex items-center gap-1"
                >
                  Google Cloud Consoleにアクセス
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>新しいプロジェクトを作成</li>
              <li>YouTube Data API v3を有効化</li>
              <li>APIキーを作成</li>
            </ol>
          </div>

          <div className="flex gap-2 justify-end">
            {apiKey && (
              <Button variant="destructive" onClick={handleClear}>
                クリア
              </Button>
            )}
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              キャンセル
            </Button>
            <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
              保存
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
