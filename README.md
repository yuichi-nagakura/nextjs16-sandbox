# testing-next16

Next.js 16 と Prisma を使ったブログアプリケーションです。

## 技術スタック

- **Framework**: Next.js 16 (App Router)
- **Database**: SQLite (Prisma ORM 7)
- **Styling**: Tailwind CSS v4
- **Linting/Formatting**: ESLint, Biome
- **Package Manager**: Bun

## セットアップ

### 1. 依存関係のインストール

```bash
bun install
```

### 2. データベースのマイグレーション

```bash
bunx prisma migrate dev
```

### 3. 初期データの投入（任意）

```bash
bunx prisma db seed
```

## 開発

開発サーバーを起動します。

```bash
bun dev
```

[http://localhost:3000](http://localhost:3000) でアプリケーションを確認できます。

## ビルド

```bash
bun run build
```

ビルド時には自動的に `prisma generate` が実行され、Prisma Client が生成されます。

## 利用可能なスクリプト

| コマンド | 説明 |
|----------|------|
| `bun dev` | 開発サーバーを起動 |
| `bun run build` | 本番用ビルド |
| `bun start` | 本番サーバーを起動 |
| `bun run lint` | ESLint を実行 |
| `bun run format` | Biome でフォーマット |
| `bun run check` | Biome でチェック |
| `bunx prisma migrate dev` | マイグレーションを適用 |
| `bunx prisma db seed` | シードデータを投入 |

## プロジェクト構成

```
├── app/              # Next.js App Router
│   ├── posts/        # ブログ記事一覧
│   └── ...
├── lib/              # ユーティリティ
│   └── prisma.ts     # Prisma Client シングルトン
├── prisma/
│   ├── schema.prisma # スキーマ定義
│   ├── migrations/   # マイグレーション
│   ├── seed.ts       # シードスクリプト
│   └── generated/    # 生成された Prisma Client（gitignore）
└── ...
```

## データベース

- **モデル**: Post (id, title, body)
- **初期データ**: シードで10件の記事を投入可能

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
