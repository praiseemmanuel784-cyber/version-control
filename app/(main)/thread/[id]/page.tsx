import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ThreadActions } from "@/components/thread/thread-actions"
import { ThreadComments } from "@/components/thread/thread-comments"
import { PiArrowLeft } from "react-icons/pi"

export default async function ThreadPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const session = await auth()

  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      author: { select: { id: true, name: true, username: true, image: true } },
      likes: { select: { userId: true } },
      _count: { select: { likes: true, comments: true } },
    },
  })

  if (!post) notFound()

  const isLiked = post.likes.some((l) => l.userId === session?.user?.id)
  const isOwner = post.author.id === session?.user?.id

  return (
    <div>
      <div className="mb-6">
        <Link
          href="/home"
          className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-text-primary"
        >
          <PiArrowLeft size={16} />
          Back
        </Link>
      </div>

      <article className="glass-card overflow-hidden">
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
                  @{post.author.username}
                </span>
              </div>
              <p className="mt-3 text-base leading-7 text-text-primary">
                {post.content || ""}
              </p>
              {post.image && (
                <div className="mt-3 overflow-hidden rounded-xl border border-border-subtle">
                  <Image
                    src={post.image}
                    alt="Post image"
                    width={600}
                    height={400}
                    className="max-h-[500px] w-full object-cover"
                    unoptimized
                  />
                </div>
              )}
              {post.video && (
                <div className="mt-3 overflow-hidden rounded-xl border border-border-subtle bg-black">
                  <video
                    src={post.video}
                    controls
                    className="max-h-[500px] w-full"
                    preload="metadata"
                  />
                </div>
              )}
              <p className="mt-4 text-xs text-text-muted">
                {post.createdAt.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center border-t border-border-subtle px-4 py-2">
          <ThreadActions
            postId={post.id}
            isLiked={isLiked}
            likeCount={post._count.likes}
            commentCount={post._count.comments}
            isOwner={isOwner}
          />
        </div>
      </article>

      <ThreadComments postId={post.id} />
    </div>
  )
}
