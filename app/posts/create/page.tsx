import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { CreatePostForm } from "@/app/components/CreatePostForm";

export default function CreatePostPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-10 px-6 bg-white dark:bg-black sm:items-start sm:px-8">
        <div className="flex w-full flex-col items-center text-center sm:items-start sm:text-left">
          <header className="mb-10 flex w-full flex-col">
            <Link
              href="/"
              className="mb-5 flex items-center gap-2 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
            >
              <ArrowLeftIcon className="h-4 w-4" aria-hidden />
              一覧に戻る
            </Link>

            <h1 className="mb-4 text-5xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
              新しい投稿を作成
            </h1>
            <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              あなたの考えやアイデアを共有しましょう
            </p>
          </header>

          <CreatePostForm />

          <Link
            href="/posts"
            className="mt-10 flex items-center gap-2 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
          >
            <ArrowLeftIcon className="h-4 w-4" aria-hidden />
            一覧に戻る
          </Link>
        </div>
      </main>
    </div>
  );
}
