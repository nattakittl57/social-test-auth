"use client"

import { useState } from "react"
import { updateProfile } from "@/app/actions/profile"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Pencil, X, Loader2 } from "lucide-react"
import type { User } from "@/lib/db/schema"

interface EditProfileFormProps {
  user: User
}

export function EditProfileForm({ user }: EditProfileFormProps) {
  const [open, setOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    const fd = new FormData(e.currentTarget)
    await updateProfile(fd)
    setIsSubmitting(false)
    setOpen(false)
  }

  if (!open) {
    return (
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        <Pencil className="mr-1.5 h-3.5 w-3.5" />
        แก้ไขโปรไฟล์
      </Button>
    )
  }

  return (
    <Card className="w-full sm:w-72">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <span className="text-sm font-semibold">แก้ไขโปรไฟล์</span>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={() => setOpen(false)}
        >
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1">
            <label className="text-xs font-medium">ชื่อแสดง</label>
            <Input
              name="name"
              defaultValue={user.name}
              placeholder="ชื่อของคุณ"
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium">ประวัติย่อ</label>
            <textarea
              name="bio"
              defaultValue={user.bio ?? ""}
              placeholder="เล่าเรื่องราวของคุณ…"
              rows={3}
              className="w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <Button type="submit" size="sm" className="w-full" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />}
            บันทึก
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

