import { headers } from "next/headers"
import { redirect, notFound } from "next/navigation"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { posts, users } from "@/lib/db/schema"
import { eq, desc } from "drizzle-orm"
import { Navbar } from "@/components/navbar"
import { ProfileHeader } from "@/components/profile-header"
import { PostCard } from "@/components/post-card"
import { EditProfileForm } from "@/components/edit-profile-form"
import { FileText } from "lucide-react"

interface ProfilePageProps {
  params: Promise<{ username: string }>
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { username } = await params
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/auth/login")

  // Find user by username
  const profileUser = await db.query.users.findFirst({
    where: eq(users.username, username),
  })

  if (!profileUser) notFound()

  // Fetch user posts
  const userPosts = await db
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
    .where(eq(posts.authorId, profileUser.id))
    .orderBy(desc(posts.createdAt))

  const isOwner = session.user.id === profileUser.id

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-2xl space-y-4 px-4 py-6">
        <ProfileHeader
          user={profileUser}
          postCount={userPosts.length}
          isOwner={isOwner}
          editForm={isOwner ? <EditProfileForm user={profileUser} /> : undefined}
        />

        {/* Divider */}
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <FileText className="h-4 w-4" />
          <span>โพสต์ทั้งหมด</span>
        </div>

        {/* Posts */}
        {userPosts.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-12 text-center text-muted-foreground">
            <FileText className="h-10 w-10 opacity-30" />
            <div>
              <p className="font-medium">ยังไม่มีโพสต์</p>
              {isOwner && <p className="text-sm">เริ่มแชร์สิ่งที่คุณคิดได้เลย!</p>}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {userPosts.map((post) => (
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

