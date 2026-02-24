"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { signOut, useSession } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { LogOut, Home, User, Feather } from "lucide-react"

export function Navbar() {
  const { data: session } = useSession()
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut()
    router.push("/auth/login")
    router.refresh()
  }

  const username = (session?.user as { username?: string })?.username ?? session?.user?.name

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-2xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/feed" className="flex items-center gap-2 font-bold text-primary">
          <Feather className="h-5 w-5" />
          <span>Social</span>
        </Link>

        {/* Nav links */}
        <nav className="flex items-center gap-1">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/feed">
              <Home className="h-4 w-4" />
              <span className="ml-1 hidden sm:inline">ฟีด</span>
            </Link>
          </Button>
          {session && (
            <Button variant="ghost" size="sm" asChild>
              <Link href={`/profile/${username}`}>
                <User className="h-4 w-4" />
                <span className="ml-1 hidden sm:inline">โปรไฟล์</span>
              </Link>
            </Button>
          )}
        </nav>

        {/* User actions */}
        {session && (
          <div className="flex items-center gap-2">
            <div className="hidden flex-col items-end sm:flex">
              <span className="text-sm font-medium leading-none">{session.user.name}</span>
              <span className="text-xs text-muted-foreground">@{username}</span>
            </div>
            <Button variant="ghost" size="icon" onClick={handleSignOut} title="ออกจากระบบ">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}

