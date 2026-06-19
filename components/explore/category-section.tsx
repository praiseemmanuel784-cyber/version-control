import { auth } from "@/lib/auth"
import { getCategoryPage } from "@/lib/actions/feed"
import { ThreadCard } from "@/components/thread/thread-card-client"
import Link from "next/link"
import { PiArrowRight } from "react-icons/pi"

export async function CategorySection({
  title,
  category,
}: {
  title: string
  category: string
}) {
  const session = await auth()
  const { posts } = await getCategoryPage(category)

  if (posts.length === 0) return null

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-text-primary">{title}</h2>
        <Link
          href={`/explore/${category}`}
          className="flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
        >
          See all <PiArrowRight size={14} />
        </Link>
      </div>
      <div className="space-y-4">
        {posts.map((post) => (
          <ThreadCard
            key={post.id}
            post={post}
            currentUserId={session?.user?.id}
          />
        ))}
      </div>
    </div>
  )
}
