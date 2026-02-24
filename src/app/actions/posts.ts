"use server"

import { revalidatePath } from "next/cache"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { posts, likes } from "@/lib/db/schema"
import { eq, and } from "drizzle-orm"

export async function createPost(formData: FormData) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/auth/login")

  const content = formData.get("content") as string
  if (!content?.trim()) return { error: "เนื้อหาไม่สามารถว่างได้" }
  if (content.length > 280) return { error: "เนื้อหาต้องไม่เกิน 280 ตัวอักษร" }

  await db.insert(posts).values({
    id: crypto.randomUUID(),
    authorId: session.user.id,
    content: content.trim(),
  })

  revalidatePath("/feed")
}

export async function deletePost(postId: string) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/auth/login")

  await db
    .delete(posts)
    .where(and(eq(posts.id, postId), eq(posts.authorId, session.user.id)))

  revalidatePath("/feed")
}

export async function toggleLike(postId: string) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/auth/login")

  const existing = await db.query.likes.findFirst({
    where: and(eq(likes.userId, session.user.id), eq(likes.postId, postId)),
  })

  if (existing) {
    await db.delete(likes).where(eq(likes.id, existing.id))
    await db
      .update(posts)
      .set({ likesCount: Math.max(0, (await db.query.posts.findFirst({ where: eq(posts.id, postId) }))?.likesCount ?? 0 - 1) })
      .where(eq(posts.id, postId))
  } else {
    await db.insert(likes).values({
      id: crypto.randomUUID(),
      userId: session.user.id,
      postId,
    })
    await db
      .update(posts)
      .set({ likesCount: ((await db.query.posts.findFirst({ where: eq(posts.id, postId) }))?.likesCount ?? 0) + 1 })
      .where(eq(posts.id, postId))
  }

  revalidatePath("/feed")
}

