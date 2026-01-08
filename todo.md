# SakuTube Project TODO

## データベース設計
- [x] 視聴履歴テーブル（watchHistory）の作成
- [x] カテゴリ嗜好テーブル（categoryPreferences）の作成
- [x] お気に入り動画テーブル（favorites）の作成
- [x] ユーザー設定テーブル（userSettings）の作成

## 認証機能
- [x] パスワードログイン機能（パスワード: saku）
- [x] 学習サイト風ログインページデザイン
- [x] ログイン後/homeへの遷移

## ホーム画面
- [x] YouTube風レイアウト実装
- [x] カテゴリ表示（勉強・ゲーム）
- [x] サムネイル表示
- [x] 動画時間表示
- [x] AIおすすめ表示

## YouTube Data API統合
- [x] YouTube Data APIキー設定
- [x] 動画検索機能実装
- [x] 検索結果一覧表示
- [x] 動画詳細情報取得

## 動画再生機能
- [x] 埋め込み再生モード
- [x] サーバーストリーム再生モード
- [x] noCookie再生モード
- [x] 再生方法切り替えUI
- [x] 画質選択機能（8K・4K・1080p・720p・360p）

## Shorts機能
- [x] Shorts動画表示
- [x] スワイプ操作対応
- [x] Shorts再生方法切り替え
- [x] 縦型レイアウト

## AIおすすめ機能
- [x] 視聴履歴ベースのおすすめロジック
- [x] カテゴリ別視聴時間分析
- [x] パーソナライズされたおすすめ生成
- [x] AIおすすめ表示UI

## UI/UX機能
- [x] ダークモード/ライトモード切替
- [x] エレガントなデザインシステム構築
- [x] レスポンシブデザイン

## Remix機能
- [x] Remixボタン実装
- [x] プロジェクト複製機能
- [x] URL変更機能
- [x] Glitch風UI

## テスト
- [x] YouTube API統合のテスト
- [ ] 認証フローのテスト
- [ ] AIおすすめロジックのテスト
- [ ] 視聴履歴保存のテスト


## 完了項目
- [x] 視聴履歴テーブル（watchHistory）の作成
- [x] カテゴリ嗜好テーブル（categoryPreferences）の作成
- [x] お気に入り動画テーブル（favorites）の作成
- [x] ユーザー設定テーブル（userSettings）の作成


## 新機能追加
- [x] プロキシ経由での動画取得機能（coproxy.io使用）
- [x] ストリーム取得再生機能の実装
- [x] Remixページにwkt GitHubリポジトリ複製機能
- [x] Remixページにutopia-proxy GitHubリポジトリ複製機能


## 追加実装
- [x] Remix後に公開URLを表示する機能
- [x] ホーム画面にAPIキー設定ボタンを追加
- [x] APIキー入力ダイアログを実装
- [x] ローカルストレージでAPIキーを管理
- [x] サーバー側のAPIキーを削除
- [x] APIキーなしでの動作対応
- [x] sakuwakame.onrender.com/wktの再生方法を確認して実装


## ユーザーリクエスト（第3弾）
- [x] 各動画にダウンロードボタンを追加
- [x] 選択した画質でMP4形式でダウンロード機能
- [x] Remixページ぀4エラーを修正
- [x] RemixページにCodeSandboxプロジェクトを追加
- [x] RemixページにCroxyProxyを追加
- [x] Remix URL自由設定機能を実装
- [x] ユーザーがカスタムURLを入力できるようにした


## ユーザーリクエスト（第4弾）
- [x] Remix後の404エラーを修正
- [x] Direct再生モードを追加（このサイトから直接ストリーム取得）
- [x] MP4/MP3変換ダウンロード機能を実装
- [x] 著作権に配慣した警告表示
- [x] WatchPageとShortsPageにDirect再生モードを追加


## ユーザーリクエスト（第5弾）
- [x] Direct再生機能を修正（実際に動画ストリームを配信）
- [x] /api/stream/:videoIdエンドポイントを実装
- [x] Remix後のURL 404エラーを修正
- [x] Vercel/Netlify/Renderと連携したワンクリックデプロイ
- [x] ユーザーが指定した独自URLでのデプロイ
- [x] デプロイ完了後に公開URLを表示


## ユーザーリクエスト（第6弾）
- [x] Direct再生機能を修正（実際に動画が再生できるようにした）
- [x] Remix後のURL 404エラーを修正
- [x] .envファイルから個人情報を削除
- [x] APIキーなどのシークレット情報をGitHubから除外
- [x] .gitignoreを設定
- [x] README.mdを作成して使用方法を記載


## ユーザーリクエスト（第7弾）
- [x] Remixでのエラーを修正
- [x] Direct再生を改善（wakameeeeee.onrender.com/wktのようなDirect再生）
- [x] CodeSandbox対応コードを実装
- [x] CodeSandboxで即座にポートが開けるようにした
- [x] CodeSandbox実行コマンドをREADMEに記載
- [x] GitHubに公開准備完了
