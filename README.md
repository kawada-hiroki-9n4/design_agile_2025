# design_agile（Next.js）セットアップ手順

このプロジェクトは Next.js（App Router）で構築されています。何もインストールされていない人でも、以下の手順でローカル環境を起動できます。

## 前提条件（インストール）
- OS: Windows 11（他 OS でも可）
- Node.js: 18.18 以上（推奨: 20 LTS、例: 20.8.1 以降）
  - インストール: https://nodejs.org/ja から LTS をダウンロードしてインストール
- npm: Node.js に同梱されています
- ブラウザ: Edge / Chrome など
- （任意）Visual Studio Code: https://code.visualstudio.com/

## 初期セットアップ
1. プロジェクトフォルダを用意
   - このフォルダ一式を `c:\design_agile` に配置します（すでに配置済みなら不要）
2. 端末を開く
   - 「スタート」→「Windows ターミナル」または「コマンド プロンプト」を起動
3. バージョン確認（任意）
   - `node -v`（例: v20.8.1）
   - `npm -v`
4. 依存関係のインストール
   - 次のコマンドを実行:
     - `cd c:\design_agile`
     - `npm install`

## ローカルホストを起動（http://localhost:3000）
- 開発サーバー起動:
  - `npm run dev`
- ブラウザでアクセス:
  - `http://localhost:3000`
- 停止方法:
  - ターミナルで `Ctrl + C`
- ポート競合時（3000 が埋まっている場合）:
  - `npm run dev -- -p 3001` など、`-p` で別ポートを指定可能

## 画面について
- トップページ（/）に「hello world」を表示します。
- 主要ファイル:
  - `app/layout.jsx`: HTML の枠組み
  - `app/page.jsx`: トップページの表示（`<h1>hello world</h1>`）
  - `package.json`: スクリプトと依存関係

## よくあるトラブルと対処
- Node のバージョン警告／エラーが出る
  - Next.js 14 系は Node 18.18 以上を推奨。Node を LTS に更新してください
- 企業内プロキシで `npm install` に失敗する
  - `npm config set proxy http://<proxy-host>:<port>`
  - `npm config set https-proxy http://<proxy-host>:<port>`
  - 必要に応じてネットワーク管理者に確認

## Material UI（MUI）の導入（任意・将来）
- 追加インストール:
  - `npm install @mui/material @emotion/react @emotion/styled`
  - （任意）`npm install @mui/icons-material @fontsource/roboto`
- 使い方の例（テーマ適用）:
  - `app/layout.jsx` で ThemeProvider/CssBaseline をラップする構成に変更します（Emotion の SSR 設定は導入時に追記）

## スクリプト一覧
- `npm run dev`: 開発サーバー起動（既定ポート 3000）
- `npm run build`: 本番ビルド
- `npm run start`: 本番ビルドした成果物を起動

## メンテナンス
- 依存更新時は `npm install` を再実行
- 重大な脆弱性がある場合は `npm audit fix --force` の実行を検討（変更に注意）

以上で、ローカルホスト（http://localhost:3000）での起動まで行えます。
