# AGENTS.md

このファイルは AI エージェントがプロジェクトを理解し、適切にコードを生成するためのガイドラインです。

## プロジェクト概要

Next.js 16 の sandbox アプリケーション。ブログ記事の CRUD 機能を持つシンプルな Web アプリ。

## 技術スタック

- **Framework**: Next.js 16 (App Router, `cacheComponents: true`)
- **Language**: TypeScript 5
- **Database**: SQLite + Prisma ORM 7 (`@prisma/adapter-libsql`)
- **Styling**: Tailwind CSS v4
- **Linting/Formatting**: Biome
- **Package Manager**: Bun
- **Runtime**: React 19

## プロジェクト構造

```
app/                  # Next.js App Router
├── page.tsx          # トップページ
├── layout.tsx        # ルートレイアウト
├── globals.css       # グローバルスタイル
├── actions/          # Server Actions
│   └── post.ts       # 投稿関連の Server Action
├── components/       # クライアントコンポーネント
│   └── CreatePostForm.tsx
├── posts/            # ブログ記事ページ
│   ├── page.tsx      # 記事一覧
│   └── create/
│       └── page.tsx  # 新規投稿
└── about/
    └── page.tsx
lib/
└── prisma.ts         # Prisma Client シングルトン
prisma/
├── schema.prisma     # スキーマ定義
├── config → prisma.config.ts
├── migrations/       # マイグレーション
├── seed.ts           # シードスクリプト
└── generated/        # 生成された Prisma Client（gitignore対象）
```

## コーディング規約

### 全般

- **言語**: コード内のコメントおよび UI テキストは日本語で記述する
- **フォーマッター**: Biome を使用（`bun run check` で lint + format）
- **インポート**: `@/` エイリアスでプロジェクトルートからの絶対パスを使用

### Next.js パターン

- **Server Components**: デフォルトで Server Component を使用する
- **Client Components**: インタラクティブな UI（フォームなど）にのみ `"use client"` を付与する
- **Server Actions**: `"use server"` を使用し、`app/actions/` ディレクトリに配置する
- **キャッシュ**: `cacheComponents` が有効。データ取得関数で `"use cache"` + `cacheLife()` + `cacheTag()` を使う
- **キャッシュ無効化**: Server Action 内で `updateTag()` を使用してキャッシュを更新する
- **ナビゲーション**: `next/link` の `Link` コンポーネントを使用する
- **画像**: `next/image` の `Image` コンポーネントを使用する

### データベース

- **ORM**: Prisma 7 を使用。クライアントは `lib/prisma.ts` のシングルトンを利用する
- **アダプター**: `@prisma/adapter-libsql` で SQLite に接続
- **マイグレーション**: `bunx prisma migrate dev` でスキーマ変更を適用
- **シード**: `bunx prisma db seed`（`bun run prisma/seed.ts`）

### スタイリング

- **Tailwind CSS v4** を使用
- ダークモード対応：`dark:` プレフィックスで対応
- ボタンスタイルは `rounded-full bg-foreground text-background` を基本とする
- レイアウトは `min-h-screen` + Flexbox で構成

### フォーム

- `useActionState` フックで Server Action のフォーム状態を管理する
- バリデーションエラーは `state.message` として返し、UI で表示する
- 送信中は `pending` 状態で UI を無効化する

## 開発コマンド

```bash
bun dev               # 開発サーバー起動
bun run build         # 本番ビルド（prisma generate 含む）
bun run lint          # Biome lint チェック
bun run check         # Biome lint + format（自動修正）
bunx prisma migrate dev  # マイグレーション適用
bunx prisma db seed      # シードデータ投入
```

## 注意事項

- `prisma/generated/` は `.gitignore` 対象。ビルド時に自動生成される
- Prisma の設定は `prisma.config.ts`（トップレベル）で管理
- Next.js の設定は `next.config.ts` で管理（`cacheComponents: true` が有効）
