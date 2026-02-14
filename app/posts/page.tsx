import { cacheLife, cacheTag } from "next/cache";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

async function getPosts() {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");

  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
  });
  return posts;
}

async function PostsList() {
  const posts = await getPosts();

  return (
    <div className="flex flex-col divide-y divide-zinc-200 dark:divide-zinc-800">
      {posts.map((post) => (
        <article key={post.id} className="flex flex-col gap-6 py-12 first:pt-0">
          <h2 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            {post.title}
          </h2>
          <p className="line-clamp-2 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            {post.body}
          </p>
          <Link
            href={`/posts/${post.id}`}
            className="flex h-12 w-fit items-center justify-center gap-2 rounded-full bg-foreground px-5 text-base font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
          >
            記事を読む
          </Link>
        </article>
      ))}
    </div>
  );
}

export default function PostsPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-10 px-6 bg-white dark:bg-black sm:items-start sm:px-8">
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <header className="mb-16 flex w-full flex-col">
            <div className="mb-4 flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-5xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                  ブログ
                </h1>
                <p className="mt-2 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                  考え、アイデア、そして物語
                </p>
              </div>
              <Link
                href="/posts/create"
                className="flex h-12 w-fit items-center justify-center gap-2 rounded-full bg-foreground px-5 text-base font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
              >
                新規投稿
              </Link>
            </div>
          </header>

          <PostsList />
        </div>
      </main>
    </div>
  );
}
