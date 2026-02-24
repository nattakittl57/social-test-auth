"use server"

import { revalidatePath } from "next/cache"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { users } from "@/lib/db/schema"
import { eq } from "drizzle-orm"

export async function updateProfile(formData: FormData) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/auth/login")

  const name = formData.get("name") as string
  const bio = formData.get("bio") as string

  if (!name?.trim()) return { error: "ชื่อไม่สามารถว่างได้" }

  await db
    .update(users)
    .set({ name: name.trim(), bio: bio?.trim() ?? null, updatedAt: new Date() })
    .where(eq(users.id, session.user.id))

  revalidatePath("/profile")
}

