"use client"

import Link from "next/link"
import Image from "next/image"
import { ThreadActions } from "./thread-actions"

type PostData = {
  id: string
  content: string | null
  image: string | null
  video: string | null
  createdAt: string
  authorId: string
  author: { id: string; name: string; username: string; image: string | null }
  likes: { userId: string }[]
  _count: { likes: number; comments: number }
}

export function ThreadCard({
  post,
  currentUserId,
}: {
  post: PostData
  currentUserId?: string
}) {
  const isLiked = post.likes.some((l) => l.userId === currentUserId)
  const isOwner = post.author.id === currentUserId

  return (
    <article className="glass-card overflow-hidden transition-all duration-200 hover:border-border-strong">
      <div className="p-4">
        <div className="flex items-start gap-3">
          <Link href={`/profile/${post.author.id}`}>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-elevated text-sm font-medium text-text-primary">
              {post.author.name[0]?.toUpperCase() || "?"}
            </div>
          </Link>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <Link
                href={`/profile/${post.author.id}`}
                className="text-sm font-semibold text-text-primary hover:underline"
              >
                {post.author.name}
              </Link>
              <span className="text-xs text-text-muted">
                @{post.author.username} · {formatTime(post.createdAt)}
              </span>
            </div>
            <Link href={`/thread/${post.id}`}>
              <p className="mt-2 text-base leading-7 text-text-primary">
                {post.content || ""}
              </p>
            </Link>
            {post.image && (
              <Link href={`/thread/${post.id}`}>
                <div className="mt-3 overflow-hidden rounded-xl border border-border-subtle">
                  <Image
                    src={post.image}
                    alt="Post image"
                    width={600}
                    height={400}
                    className="max-h-[400px] w-full object-cover"
                    unoptimized
                  />
                </div>
              </Link>
            )}
            {post.video && (
              <Link href={`/thread/${post.id}`}>
                <div className="mt-3 overflow-hidden rounded-xl border border-border-subtle bg-black">
                  <video
                    src={post.video}
                    controls
                    className="max-h-[500px] w-full"
                    preload="metadata"
                  />
                </div>
              </Link>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-border-subtle px-4 py-2">
        <ThreadActions
          postId={post.id}
          isLiked={isLiked}
          likeCount={post._count.likes}
          commentCount={post._count.comments}
          isOwner={isOwner}
        />
      </div>
    </article>
  )
}

function formatTime(dateStr: string) {
  const date = new Date(dateStr)
  const now = Date.now()
  const diff = now - date.getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d`
  return date.toLocaleDateString()
}
