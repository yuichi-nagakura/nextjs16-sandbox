import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "./generated/client";

const adapter = new PrismaLibSql({
  url: "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

const initialPosts = [
  { title: "はじめてのブログ", body: "これは最初の記事です。ブログを始めることにしました。" },
  { title: "Next.js 16の新機能", body: "Next.js 16では多くの新機能が追加されました。キャッシュコンポーネントなどが注目されています。" },
  { title: "PrismaとSQLite", body: "Prismaを使うとSQLiteデータベースを簡単に扱えます。型安全なクエリが魅力です。" },
  { title: "React 19の変更点", body: "React 19ではuseフックやServer Componentsの改善など、多くの変更があります。" },
  { title: "TypeScriptの型推論", body: "TypeScriptの型推論を活用すると、より安全なコードを書くことができます。" },
  { title: "Tailwind CSS v4", body: "Tailwind CSS v4では新しい設定方法やパフォーマンスの改善が行われています。" },
  { title: "Web開発のベストプラクティス", body: "アクセシビリティ、パフォーマンス、SEOを意識した開発が重要です。" },
  { title: "データベース設計の基礎", body: "正規化と非正規化のバランスを考えることが、良いスキーマ設計の鍵です。" },
  { title: "API設計の考え方", body: "RESTful APIやGraphQLなど、用途に応じたAPI設計が求められます。" },
  { title: "継続的学習のすすめ", body: "技術は日々進化しています。継続的に学び続けることが大切です。" },
];

async function main() {
  for (const post of initialPosts) {
    await prisma.post.create({ data: post });
  }
  console.log("10件の初期データを投入しました。");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
