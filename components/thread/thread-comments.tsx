"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { getComments, createComment } from "@/lib/actions/comments"
import { Button } from "@/components/ui/button"
import { PiSpinner } from "react-icons/pi"

type CommentData = Awaited<ReturnType<typeof getComments>>[number]

export function ThreadComments({ postId }: { postId: string }) {
  const router = useRouter()
  const [comments, setComments] = useState<CommentData[]>([])
  const [loading, setLoading] = useState(true)
  const [content, setContent] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    getComments(postId).then((data) => {
      setComments(data)
      setLoading(false)
    })
  }, [postId])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!content.trim() || submitting) return

    setSubmitting(true)
    setError("")

    const formData = new FormData()
    formData.set("content", content)
    formData.set("postId", postId)

    const result = await createComment(formData)

    if (result?.error) {
      setError(typeof result.error === "string" ? result.error : "Something went wrong")
      setSubmitting(false)
    } else {
      setContent("")
      setSubmitting(false)
      const updated = await getComments(postId)
      setComments(updated)
      router.refresh()
    }
  }

  return (
    <div className="mt-6">
      <h3 className="mb-4 text-lg font-semibold text-text-primary">
        Comments
      </h3>

      <form onSubmit={handleSubmit} className="glass-card mb-6 p-3">
        <div className="flex gap-3">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write a comment..."
            className="min-h-[60px] flex-1 resize-none bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
            maxLength={500}
          />
        </div>
        {error && (
          <p className="mb-2 text-xs text-error">{error}</p>
        )}
        <div className="flex items-center justify-between border-t border-border-subtle pt-3">
          <span className="text-xs text-text-muted">{content.length}/500</span>
          <Button
            type="submit"
            disabled={!content.trim() || submitting}
            size="sm"
            className="rounded-full"
          >
            {submitting ? (
              <PiSpinner size={14} className="animate-spin" />
            ) : null}
            {submitting ? "Posting..." : "Comment"}
          </Button>
        </div>
      </form>

      {loading ? (
        <div className="flex justify-center py-8">
          <PiSpinner size={20} className="animate-spin text-text-muted" />
        </div>
      ) : comments.length === 0 ? (
        <p className="py-8 text-center text-sm text-text-muted">
          No comments yet. Be the first!
        </p>
      ) : (
        <div className="space-y-3">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="glass-card rounded-xl p-4"
            >
              <div className="flex items-start gap-3">
                <Link href={`/profile/${comment.author.id}`}>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-elevated text-xs font-medium text-text-primary">
                    {comment.author.name[0]?.toUpperCase() || "?"}
                  </div>
                </Link>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/profile/${comment.author.id}`}
                      className="text-sm font-semibold text-text-primary hover:underline"
                    >
                      {comment.author.name}
                    </Link>
                    <span className="text-xs text-text-muted">
                      @{comment.author.username}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-6 text-text-primary">
                    {comment.content}
                  </p>
                  <p className="mt-1 text-xs text-text-muted">
                    {formatTime(comment.createdAt)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function formatTime(dateStr: string) {
  const date = new Date(dateStr)
  const now = Date.now()
  const diff = now - date.getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d ago`
  return date.toLocaleDateString()
}
