import { auth } from "@/lib/auth"
import { getFeedPage } from "@/lib/actions/feed"
import { ThreadCard as ThreadCardClient } from "./thread-card-client"
import { LoadMore } from "./load-more"
import { PiSparkleDuotone } from "react-icons/pi"

export async function ThreadList() {
  const session = await auth()
  const { posts, nextCursor } = await getFeedPage()

  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-elevated">
          <PiSparkleDuotone size={28} className="text-text-muted" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-text-primary">No threads yet</h2>
        <p className="mt-1 text-sm text-text-muted">Be the first to share something!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <ThreadCardClient
          key={post.id}
          post={post}
          currentUserId={session?.user?.id}
        />
      ))}
      <LoadMore
        initialCursor={nextCursor}
        currentUserId={session?.user?.id}
      />
    </div>
  )
}
