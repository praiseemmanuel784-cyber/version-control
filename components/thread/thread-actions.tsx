"use client"

import { useRouter } from "next/navigation"
import Link from "next/link"
import { toggleLike, deletePost } from "@/lib/actions/posts"
import { PiHeart, PiHeartFill, PiTrash, PiChatCircle } from "react-icons/pi"
import { useState } from "react"

export function ThreadActions({
  postId,
  isLiked: initialLiked,
  likeCount: initialCount,
  commentCount,
  isOwner,
}: {
  postId: string
  isLiked: boolean
  likeCount: number
  commentCount?: number
  isOwner: boolean
}) {
  const router = useRouter()
  const [liked, setLiked] = useState(initialLiked)
  const [likeCount, setLikeCount] = useState(initialCount)
  const [loading, setLoading] = useState(false)

  async function handleLike() {
    if (loading) return
    setLoading(true)
    setLiked(!liked)
    setLikeCount(liked ? likeCount - 1 : likeCount + 1)

    const result = await toggleLike(postId)
    if (result?.error) {
      setLiked(liked)
      setLikeCount(initialCount)
    }
    setLoading(false)
  }

  async function handleDelete() {
    if (!confirm("Delete this post?")) return
    const result = await deletePost(postId)
    if (!result?.error) {
      router.refresh()
    }
  }

  return (
    <div className="flex items-center gap-6">
      <button
        onClick={handleLike}
        disabled={loading}
        className={`flex items-center gap-1.5 text-sm transition-all ${
          liked ? "text-accent-pink" : "text-text-muted hover:text-accent-pink"
        }`}
      >
        {liked ? <PiHeartFill size={18} /> : <PiHeart size={18} />}
        <span>{likeCount}</span>
      </button>
      <Link
        href={`/thread/${postId}`}
        className="flex items-center gap-1.5 text-sm text-text-muted transition-all hover:text-accent-blue"
      >
        <PiChatCircle size={18} />
        {commentCount != null && commentCount > 0 && <span>{commentCount}</span>}
      </Link>
      {isOwner && (
        <button
          onClick={handleDelete}
          className="ml-auto flex items-center gap-1.5 text-sm text-text-muted transition-all hover:text-error"
        >
          <PiTrash size={16} />
        </button>
      )}
    </div>
  )
}
