# SakuTube - YouTube風学習動画プラットフォーム

エレガントで完璧なスタイルの学習動画プラットフォーム。YouTube Data APIを使用した動画検索、AIおすすめ機能、複数の再生方法、Shorts機能を備えています。

## 🎯 主な機能

### 認証
- **パスワード認証** - シンプルで安全なログイン機能
- **セッション管理** - ユーザーセッションの自動管理

### 動画機能
- **YouTube検索** - YouTube Data APIを使用したキーワード検索
- **カテゴリ表示** - 勉強・ゲームなどのカテゴリ別表示
- **複数の再生方法**
  - 埋め込み再生
  - noCookie再生（プライバシー重視）
  - ストリーミング再生
  - プロキシ再生（coproxy.io経由）
  - Direct再生（直接再生）

### 画質選択
- 8K / 4K / 1080p / 720p / 360p から選択可能

### Shorts機能
- 60秒以下の短編動画
- スワイプ操作対応
- キーボード操作対応（↑↓キー）
- 再生方法の切り替え対応

### AIおすすめ機能
- 視聴履歴ベースのパーソナライズされたおすすめ
- カテゴリ別視聴時間の分析
- 学習進捗の追跡

### ユーザー機能
- 視聴履歴の保存
- お気に入り動画の管理
- カテゴリ別の視聴時間分析
- ダークモード/ライトモード切替

### Remix機能
- プロジェクトをワンクリックで複製
- Vercel/Netlify/Renderへの自動デプロイ
- カスタムURLでの公開

## 🚀 クイックスタート

### CodeSandboxで即座に実行（推奨）

```
https://codesandbox.io/s/github/sakutube/sakutube
```

上記リンクをクリックすると、CodeSandboxで自動的にプロジェクトが起動します。

**CodeSandboxでの実行コマンド:**

```bash
# 開発サーバーを起動
pnpm dev

# テストを実行
pnpm test

# ビルド
pnpm build
```

詳細は[CodeSandboxセットアップガイド](./CODESANDBOX_SETUP.md)を参照してください。

## GitHubで公開中

このプロジェクトはGitHubで公開されています。

**GitHubリポジトリ**: [sakutube/sakutube](https://github.com/sakutube/sakutube)

## セットアップ方法

### 必要な環境
- Node.js 18以上
- npm または pnpm
- MySQL/TiDBデータベース

### インストール

```bash
# リポジトリをクローン
git clone https://github.com/yourusername/sakutube.git
cd sakutube

# 依存パッケージをインストール
pnpm install

# データベースをセットアップ
pnpm db:push
```

### 環境変数の設定

`.env.local`ファイルを作成して、以下の環境変数を設定してください：

```env
# YouTube Data API キー
# https://console.cloud.google.com/ から取得
YOUTUBE_API_KEY=your_youtube_api_key_here

# データベース接続文字列
DATABASE_URL=mysql://user:password@host:3306/sakutube

# JWT シークレット
JWT_SECRET=your_jwt_secret_here

# その他の設定
VITE_APP_TITLE=SakuTube
VITE_APP_ID=your_app_id
```

### 開発サーバーの起動

```bash
# 開発モードで起動
pnpm dev

# ブラウザで http://localhost:3000 にアクセス
```

### ログイン
- **パスワード**: `saku`

## 🏗️ プロジェクト構造

```
sakutube/
├── client/                 # フロントエンド（React）
│   ├── src/
│   │   ├── pages/         # ページコンポーネント
│   │   ├── components/    # 再利用可能なコンポーネント
│   │   ├── contexts/      # React Context
│   │   ├── lib/           # ユーティリティ
│   │   └── App.tsx        # ルーティング
│   └── index.html
├── server/                 # バックエンド（Express + tRPC）
│   ├── routers.ts         # tRPCルーター
│   ├── db.ts              # データベースヘルパー
│   ├── youtube.ts         # YouTube API統合
│   ├── stream.ts          # ストリーミング機能
│   ├── proxy.ts           # プロキシ機能
│   └── _core/             # フレームワークコア
├── drizzle/               # データベーススキーマ
│   └── schema.ts
├── shared/                # 共有コード
└── package.json
```

## 🔧 主要な技術スタック

- **フロントエンド**: React 19 + Tailwind CSS 4 + shadcn/ui
- **バックエンド**: Express 4 + tRPC 11
- **データベース**: MySQL/TiDB + Drizzle ORM
- **認証**: Manus OAuth + パスワード認証
- **API**: YouTube Data API v3
- **テスト**: Vitest

## 📚 API エンドポイント

### YouTube検索
```typescript
trpc.youtube.search.useQuery({
  query: "検索キーワード",
  maxResults: 20
})
```

### AIおすすめ
```typescript
trpc.ai.getRecommendations.useQuery({
  userId: "user_id"
})
```

### 視聴履歴
```typescript
trpc.history.addWatchHistory.useMutation({
  videoId: "video_id",
  duration: 300,
  category: "勉強"
})
```

## 🎨 デザイン

- **テーマ**: ダークモード/ライトモード対応
- **スタイル**: Tailwind CSS 4 + カスタムCSS
- **アイコン**: Lucide React
- **アニメーション**: Framer Motion

## 🧪 テスト

```bash
# テストを実行
pnpm test

# テストをウォッチモードで実行
pnpm test:watch
```

## 📦 ビルド

```bash
# 本番用にビルド
pnpm build

# ビルド結果を確認
pnpm start
```

## 🚀 デプロイ

### Vercelへのデプロイ

```bash
npm install -g vercel
vercel
```

### Netlifyへのデプロイ

```bash
npm install -g netlify-cli
netlify deploy
```

### Renderへのデプロイ

Remixページから「Renderにデプロイ」ボタンをクリックしてワンクリックデプロイ

## 📝 ライセンス

MIT License

## 🤝 貢献

プルリクエストを歓迎します。大きな変更の場合は、まずissueを開いて変更内容を議論してください。

## 📧 サポート

問題が発生した場合は、GitHubのissueセクションで報告してください。

## 🔐 セキュリティ

- APIキーは環境変数で管理してください
- `.env`ファイルをGitにコミットしないでください
- パスワードは安全に保管してください
- 本番環境ではHTTPSを使用してください

## 📄 更新ログ

### v1.0.0 (2024-01-08)
- 初版リリース
- YouTube検索機能
- AIおすすめ機能
- Shorts機能
- 複数の再生方法
- Remix機能
- ダークモード対応
