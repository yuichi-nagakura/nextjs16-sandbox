"use client";

import { useActionState } from "react";
import { createPost } from "@/app/actions/post";

const initialState = {
  message: "",
};

export function CreatePostForm() {
  const [state, formAction, pending] = useActionState(createPost, initialState);

  return (
    <form action={formAction} className="flex w-full flex-col gap-6">
      <div className="flex w-full flex-col gap-2">
        <label
          htmlFor="title"
          className="text-base font-medium text-black dark:text-zinc-50"
        >
          タイトル
        </label>
        <input
          type="text"
          id="title"
          name="title"
          required
          disabled={pending}
          className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-3 text-base text-black placeholder-zinc-500 transition-colors focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-200 disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder-zinc-400 dark:focus:border-zinc-600 dark:focus:ring-zinc-800"
          placeholder="投稿のタイトルを入力"
        />
      </div>
      <div className="flex w-full flex-col gap-2">
        <label
          htmlFor="body"
          className="text-base font-medium text-black dark:text-zinc-50"
        >
          本文
        </label>
        <textarea
          id="body"
          name="body"
          required
          disabled={pending}
          rows={8}
          className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-3 text-base text-black placeholder-zinc-500 transition-colors focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-200 disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder-zinc-400 dark:focus:border-zinc-600 dark:focus:ring-zinc-800"
          placeholder="投稿の本文を入力"
        />
      </div>
      {state?.message && (
        <p
          aria-live="polite"
          className="text-base text-red-600 dark:text-red-400"
        >
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-foreground px-5 text-base font-medium text-background transition-colors hover:bg-[#383838] disabled:opacity-50 dark:hover:bg-[#ccc]"
      >
        {pending ? "作成中..." : "投稿する"}
      </button>
    </form>
  );
}
