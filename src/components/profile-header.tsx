import Image from "next/image"
import type { User } from "@/lib/db/schema"
import { CalendarDays, FileText } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface ProfileHeaderProps {
  user: User
  postCount: number
  isOwner: boolean
  editForm?: React.ReactNode
}

export function ProfileHeader({ user, postCount, isOwner, editForm }: ProfileHeaderProps) {
  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  const joinedYear = new Date(user.createdAt).getFullYear()

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          {/* Avatar */}
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
            {user.image ? (
              <Image
                src={user.image}
                alt={user.name}
                width={80}
                height={80}
                className="h-20 w-20 rounded-full object-cover"
              />
            ) : (
              initials
            )}
          </div>

          {/* Info */}
          <div className="flex-1 space-y-2 text-center sm:text-left">
            <div>
              <h1 className="text-xl font-bold">{user.name}</h1>
              <p className="text-sm text-muted-foreground">@{user.username}</p>
            </div>

            {user.bio && (
              <p className="text-sm leading-relaxed text-foreground/80">{user.bio}</p>
            )}

            <div className="flex flex-wrap justify-center gap-4 sm:justify-start">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <FileText className="h-3.5 w-3.5" />
                <span>
                  <span className="font-semibold text-foreground">{postCount}</span> โพสต์
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <CalendarDays className="h-3.5 w-3.5" />
                <span>เข้าร่วมปี {joinedYear}</span>
              </div>
            </div>
          </div>

          {/* Edit button area */}
          {isOwner && <div className="sm:self-start">{editForm}</div>}
        </div>
      </CardContent>
    </Card>
  )
}

