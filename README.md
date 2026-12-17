# 落とし物マッチングアプリ(仮)

利用者：施設職員や学生、学校職員

- 落とし物の登録カテゴリ検索
- 問い合わせ
- 返却ステータスの管理

書いてある機能以外にもユニークな機能を追加してOK
細かい設定、対象などは変更してOK

HTML, JS(TSでも可), CSS

## プロダクトゴール

初めて使う人でも説明なしで、落とし物の登録から返却までを迷わず終えられるアプリを作る

## ロール

- PO: @kurazuuuuuu
- SM: @kamekodai
- Dev: @KAYAKUcreeper

## 開発環境

- Node.js 24 以上
- pnpm 12

```sh
pnpm install
pnpm db:migrate   # ローカルD1にマイグレーションを適用
pnpm dev          # http://localhost:5173（FE + API を Cloudflare Vite プラグインで一体起動）
```

| パス | 内容 |
| --- | --- |
| `apps/frontend` | Vite + React + TypeScript。Cloudflare Vite プラグインで Worker と静的アセットを一体ビルド・配信。`cf` の設定は `apps/frontend/cloudflare.config.ts` |
| `apps/backend` | Hono on Cloudflare Workers + D1(binding: `DB`) + R2(binding: `IMAGES`)。マイグレーションは `apps/backend/migrations`。ローカルでは D1・R2 とも `apps/frontend/.cloudflare/state` に保存される |

`apps/frontend/cloudflare.config.ts` を変更したら `pnpm --filter frontend cf-typegen`（`cf workers types`）で型を再生成する。デプロイは `pnpm deploy`（`cf deploy`）。本番 URL は https://team-nine.krz-tech.net 。D1(`team-nine`)・R2(`team-nine-images`) は作成済み。

### API の接続先

フロントエンドはビルド時に `VITE_API_BASE_URL` を参照して API の接続先を決める。省略時は同一オリジン（`/api`）に接続する。

```sh
VITE_API_BASE_URL=https://example.com pnpm build
```

ローカル開発では `.env.local` などに設定してもよい（`apps/frontend/.env.example` 参照）。

### フロントエンドの構成

`apps/frontend/src` は役割ごとに分ける。

| パス | 内容 |
| --- | --- |
| `App.tsx` | URL と画面の対応 |
| `pages/` | 画面。一覧(`/`)・詳細(`/items/:id`)・登録(`/register`)・ログイン(`/login`) |
| `components/` | 複数の画面で使う部品と、画面から切り出した部品 |
| `hooks/` | 画面から状態を使うためのフック。落とし物のデータは `useLostItems`、登録フォームの入力内容は `useRegisterForm` |
| `providers/` | フックが返す状態の本体。画面を移動しても消えないよう `main.tsx` で全体を囲む |
| `lib/` | 型、保存処理、選択肢、整形など React に依存しない処理 |
| `styles/` | 複数のコンポーネントで共有するスタイル |

スタイルは CSS Modules で、コンポーネントと同じ場所に `<コンポーネント名>.module.css` を置く。
