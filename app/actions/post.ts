"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export type CreatePostState = {
  message: string;
};

export async function createPost(
  _prevState: CreatePostState,
  formData: FormData,
): Promise<CreatePostState> {
  const title = formData.get("title");
  const body = formData.get("body");

  if (typeof title !== "string" || !title.trim()) {
    return { message: "タイトルを入力してください" };
  }

  if (typeof body !== "string" || !body.trim()) {
    return { message: "本文を入力してください" };
  }

  try {
    await prisma.post.create({
      data: {
        title: title.trim(),
        body: body.trim(),
      },
    });
  } catch {
    return { message: "投稿の作成に失敗しました" };
  }

  // キャッシュをクリア
  revalidatePath("/posts");

  // リダイレクト
  redirect("/posts");
}
