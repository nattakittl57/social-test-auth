import Link from "next/link"
import Image from "next/image"
import { formatDistanceToNow } from "@/lib/utils"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Heart, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { deletePost } from "@/app/actions/posts"
import type { Post, User } from "@/lib/db/schema"

interface PostCardProps {
  post: Post & { author: Pick<User, "id" | "name" | "username" | "image"> }
  currentUserId?: string
  isLiked?: boolean
}

export function PostCard({ post, currentUserId, isLiked }: PostCardProps) {
  const isOwner = currentUserId === post.authorId
  const username = post.author.username
  const initials = post.author.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardHeader className="flex flex-row items-start gap-3 space-y-0 pb-2">
        {/* Avatar */}
        <Link href={`/profile/${username}`} className="shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
            {post.author.image ? (
              <Image
                src={post.author.image}
                alt={post.author.name}
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              initials
            )}
          </div>
        </Link>

        {/* Author info */}
        <div className="flex-1 space-y-0.5">
          <div className="flex items-center justify-between">
            <div>
              <Link
                href={`/profile/${username}`}
                className="font-semibold leading-none hover:underline"
              >
                {post.author.name}
              </Link>
              <p className="text-xs text-muted-foreground">@{username}</p>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xs text-muted-foreground">
                {formatDistanceToNow(new Date(post.createdAt))}
              </span>
              {isOwner && (
                <form action={deletePost.bind(null, post.id)}>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-muted-foreground hover:text-destructive"
                    type="submit"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-3 pl-[3.25rem]">
        <p className="whitespace-pre-wrap text-sm leading-relaxed">{post.content}</p>

        {/* Actions */}
        <div className="mt-3 flex items-center gap-4">
          <button className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-red-500">
            <Heart
              className={`h-4 w-4 ${isLiked ? "fill-red-500 text-red-500" : ""}`}
            />
            <span>{post.likesCount}</span>
          </button>
        </div>
      </CardContent>
    </Card>
  )
}

