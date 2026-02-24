"use client"

import { useRef, useState } from "react"
import { createPost } from "@/app/actions/posts"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2, Send } from "lucide-react"

const MAX_CHARS = 280

export function PostComposer() {
  const [content, setContent] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const remaining = MAX_CHARS - content.length
  const isOverLimit = remaining < 0

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim() || isOverLimit || isSubmitting) return

    setIsSubmitting(true)
    const fd = new FormData()
    fd.set("content", content)
    await createPost(fd)
    setContent("")
    setIsSubmitting(false)
    formRef.current?.reset()
  }

  return (
    <Card>
      <CardContent className="pt-4">
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-3">
          <textarea
            name="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="มีอะไรอยู่ในใจ?"
            rows={3}
            className="w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <div className="flex items-center justify-between">
            <span
              className={`text-xs ${
                isOverLimit
                  ? "font-semibold text-destructive"
                  : remaining <= 20
                  ? "text-amber-500"
                  : "text-muted-foreground"
              }`}
            >
              {remaining}
            </span>
            <Button
              type="submit"
              size="sm"
              disabled={!content.trim() || isOverLimit || isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
              ) : (
                <Send className="mr-1.5 h-3.5 w-3.5" />
              )}
              โพสต์
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

