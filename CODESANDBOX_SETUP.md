# CodeSandbox セットアップガイド

このガイドでは、CodeSandboxでSakuTubeを実行する方法を説明します。

## 🚀 クイックスタート

### 方法1: CodeSandboxで直接開く（推奨）

以下のリンクをクリックして、CodeSandboxで直接プロジェクトを開きます：

```
https://codesandbox.io/s/github/sakutube/sakutube
```

### 方法2: GitHubからインポート

1. [CodeSandbox](https://codesandbox.io)にアクセス
2. 「Create」をクリック
3. 「Import from GitHub」を選択
4. このリポジトリのURLを入力：`https://github.com/sakutube/sakutube`
5. 「Import」をクリック

## ⚙️ 環境変数の設定

CodeSandboxで実行するには、以下の環境変数を設定する必要があります：

### 1. Secrets（シークレット）の設定

CodeSandboxの左側パネルから「Secrets」を選択し、以下の環境変数を追加します：

```
YOUTUBE_API_KEY=your_youtube_api_key_here
JWT_SECRET=your_jwt_secret_here
DATABASE_URL=file:./dev.db
VITE_APP_ID=codesandbox-app
VITE_APP_TITLE=SakuTube
```

### 2. YouTube Data APIキーの取得

1. [Google Cloud Console](https://console.cloud.google.com/)にアクセス
2. 新しいプロジェクトを作成
3. YouTube Data API v3を有効にする
4. APIキーを生成
5. CodeSandboxのSecretsに追加

## 📦 インストール

CodeSandboxで自動的にインストールが開始されます。以下のコマンドを手動で実行することもできます：

```bash
# 依存パッケージをインストール
pnpm install

# データベースをセットアップ
pnpm db:push
```

## 🎯 開発サーバーの起動

CodeSandboxの「Tasks」パネルから「dev」タスクを実行するか、ターミナルで以下を実行：

```bash
pnpm dev
```

サーバーが起動すると、自動的にプレビューウィンドウが開きます。

## 🔐 ログイン

- **パスワード**: `saku`

## 🧪 テストの実行

```bash
pnpm test
```

## 🏗️ ビルド

```bash
pnpm build
```

## 📝 コマンド一覧

| コマンド | 説明 |
|---------|------|
| `pnpm dev` | 開発サーバーを起動 |
| `pnpm build` | 本番用にビルド |
| `pnpm start` | ビルド後のサーバーを起動 |
| `pnpm test` | テストを実行 |
| `pnpm db:push` | データベーススキーマをプッシュ |
| `pnpm format` | コードをフォーマット |
| `pnpm check` | TypeScriptをチェック |

## 🌐 ポート情報

- **開発サーバー**: http://localhost:3000
- **API**: http://localhost:3000/api/trpc

## 💡 トラブルシューティング

### ポートが開かない場合

1. CodeSandboxの「Ports」パネルを確認
2. ポート3000が表示されているか確認
3. 表示されていない場合は、ターミナルで以下を実行：

```bash
pnpm dev
```

### データベースエラーが出る場合

```bash
# データベースをリセット
rm dev.db
pnpm db:push
```

### 依存パッケージのエラーが出る場合

```bash
# 依存パッケージを再インストール
pnpm install --force
```

## 🚀 デプロイ

CodeSandboxから以下のサービスにデプロイできます：

- **Vercel**: CodeSandboxの「Deploy」ボタンから直接デプロイ
- **Netlify**: GitHubと連携してデプロイ
- **Render**: GitHubと連携してデプロイ

## 📚 参考リンク

- [CodeSandbox ドキュメント](https://codesandbox.io/docs)
- [SakuTube README](./README.md)
- [YouTube Data API ドキュメント](https://developers.google.com/youtube/v3)

## ❓ よくある質問

**Q: CodeSandboxでデータベースを使用できますか？**
A: はい、SQLiteを使用できます。`DATABASE_URL=file:./dev.db`と設定してください。

**Q: 本番環境ではどのデータベースを使用すべきですか？**
A: MySQL/TiDBを推奨します。詳細はREADME.mdを参照してください。

**Q: YouTube APIキーなしで実行できますか？**
A: はい、基本的な機能は動作しますが、検索とおすすめ機能は制限されます。

## 🤝 サポート

問題が発生した場合は、[GitHubのissue](https://github.com/sakutube/sakutube/issues)で報告してください。
