"use client"

import { useState } from "react"
import { getFeedPage, getTrendingPage } from "@/lib/actions/feed"
import { ThreadCard } from "./thread-card-client"
import { PiSpinner } from "react-icons/pi"

type PostData = Awaited<ReturnType<typeof getFeedPage>>["posts"][number]

export function LoadMore({
  initialCursor,
  currentUserId,
  fetchFn = getFeedPage,
}: {
  initialCursor: string | null
  currentUserId?: string
  fetchFn?: typeof getFeedPage | typeof getTrendingPage
}) {
  const [cursor, setCursor] = useState(initialCursor)
  const [posts, setPosts] = useState<PostData[]>([])
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(initialCursor !== null)

  async function loadMore() {
    if (!cursor || loading) return
    setLoading(true)

    const result = await fetchFn(cursor)
    setPosts((prev) => [...prev, ...result.posts])
    setCursor(result.nextCursor)
    setHasMore(result.nextCursor !== null)
    setLoading(false)
  }

  if (!hasMore && posts.length === 0) return null

  return (
    <>
      {posts.map((post) => (
        <ThreadCard key={post.id} post={post} currentUserId={currentUserId} />
      ))}
      {hasMore && (
        <div className="flex justify-center py-6">
          <button
            onClick={loadMore}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-glass px-6 py-2.5 text-sm font-medium text-text-secondary backdrop-blur-md transition-all hover:bg-surface-elevated hover:text-text-primary disabled:opacity-50"
          >
            {loading ? (
              <>
                <PiSpinner size={16} className="animate-spin" />
                Loading...
              </>
            ) : (
              "Show more"
            )}
          </button>
        </div>
      )}
    </>
  )
}
