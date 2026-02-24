import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { posts, users } from "@/lib/db/schema"
import { eq, desc } from "drizzle-orm"
import { Navbar } from "@/components/navbar"
import { PostComposer } from "@/components/post-composer"
import { PostCard } from "@/components/post-card"
import { Newspaper } from "lucide-react"

export default async function FeedPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/auth/login")

  // Fetch posts with author info
  const feedPosts = await db
    .select({
      id: posts.id,
      authorId: posts.authorId,
      content: posts.content,
      likesCount: posts.likesCount,
      createdAt: posts.createdAt,
      updatedAt: posts.updatedAt,
      author: {
        id: users.id,
        name: users.name,
        username: users.username,
        image: users.image,
      },
    })
    .from(posts)
    .innerJoin(users, eq(posts.authorId, users.id))
    .orderBy(desc(posts.createdAt))
    .limit(50)

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-2xl space-y-4 px-4 py-6">
        {/* Composer */}
        <PostComposer />

        {/* Posts */}
        {feedPosts.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-16 text-center text-muted-foreground">
            <Newspaper className="h-12 w-12 opacity-30" />
            <div>
              <p className="font-medium">ยังไม่มีโพสต์</p>
              <p className="text-sm">เป็นคนแรกที่แชร์สิ่งที่คุณคิด!</p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {feedPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                currentUserId={session.user.id}
              />
            ))}
          </div>
        )}
      </main>
    </>
  )
}

