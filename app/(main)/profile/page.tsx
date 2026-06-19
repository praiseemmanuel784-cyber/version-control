import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { ThreadActions } from "@/components/thread/thread-actions"
import { PiUserDuotone, PiSparkleDuotone, PiPencilSimple } from "react-icons/pi"
import Link from "next/link"
import Image from "next/image"

export default async function ProfilePage() {
  const session = await auth()
  if (!session?.user) return null

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { bio: true, image: true },
  })

  const posts = await prisma.post.findMany({
    where: { authorId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: {
      likes: { select: { userId: true } },
      _count: { select: { likes: true } },
    },
  })

  return (
    <div>
      <div className="glass-card mb-6 overflow-hidden">
        <div className="p-6 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-surface-elevated">
            {user?.image ? (
              <Image
                src={user.image}
                alt={session.user.name || ""}
                width={80}
                height={80}
                className="h-full w-full object-cover"
                unoptimized
              />
            ) : (
              <PiUserDuotone size={36} className="text-text-muted" />
            )}
          </div>
          <h1 className="mt-4 text-xl font-semibold text-text-primary">
            {session.user.name}
          </h1>
          <p className="text-sm text-text-muted">@{session.user.username}</p>
          {user?.bio && (
            <p className="mx-auto mt-3 max-w-md text-sm text-text-secondary">{user.bio}</p>
          )}
          <div className="mt-4 flex justify-center gap-8 text-sm">
            <div>
              <span className="font-semibold text-text-primary">{posts.length}</span>
              <span className="ml-1 text-text-muted">threads</span>
            </div>
          </div>
          <div className="mt-4">
            <Link
              href="/profile/edit"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle px-5 py-2 text-sm font-medium text-text-secondary transition-all hover:bg-surface-elevated hover:text-text-primary"
            >
              <PiPencilSimple size={15} />
              Edit Profile
            </Link>
          </div>
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-elevated">
            <PiSparkleDuotone size={28} className="text-text-muted" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-text-primary">No threads yet</h2>
          <p className="mt-1 text-sm text-text-muted">
            Your threads will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => {
            const isLiked = post.likes.some((l) => l.userId === session.user.id)
            return (
              <article
                key={post.id}
                className="glass-card overflow-hidden transition-all duration-200 hover:border-border-strong"
              >
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-elevated text-sm font-medium text-text-primary">
                      {session.user.name?.[0]?.toUpperCase() || "?"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link href={`/thread/${post.id}`}>
                        <p className="text-base leading-7 text-text-primary">
                          {post.content}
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
                              className="max-h-[300px] w-full object-cover"
                              unoptimized
                            />
                          </div>
                        </Link>
                      )}
                      <p className="mt-2 text-xs text-text-muted">
                        {post.createdAt.toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center border-t border-border-subtle px-4 py-2">
                  <ThreadActions
                    postId={post.id}
                    isLiked={isLiked}
                    likeCount={post._count.likes}
                    isOwner={true}
                  />
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
