"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { PostType } from "@prisma/client"
import { revalidatePath } from "next/cache"

const PAGE_SIZE = 5

export type ReelData = {
  id: string
  content: string | null
  video: string | null
  image: string | null
  createdAt: string
  authorId: string
  author: { id: string; name: string; username: string; image: string | null }
  likes: { userId: string }[]
  _count: { likes: number; comments: number }
}

export async function getReelsPage(cursor?: string) {
  const reels = await prisma.post.findMany({
    take: PAGE_SIZE + 1,
    ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
    where: { type: PostType.REEL },
    orderBy: { createdAt: "desc" },
    include: {
      author: { select: { id: true, name: true, username: true, image: true } },
      likes: { select: { userId: true } },
      _count: { select: { likes: true, comments: true } },
    },
  })

  const hasMore = reels.length > PAGE_SIZE
  const items = hasMore ? reels.slice(0, PAGE_SIZE) : reels
  const nextCursor = hasMore ? items[items.length - 1].id : null

  const serialized: ReelData[] = items.map((reel) => ({
    id: reel.id,
    content: reel.content,
    video: reel.video,
    image: reel.image,
    createdAt: reel.createdAt.toISOString(),
    authorId: reel.authorId,
    author: reel.author,
    likes: reel.likes,
    _count: reel._count,
  }))

  return { reels: serialized, nextCursor }
}

export async function createReel(formData: FormData) {
  const session = await auth()
  if (!session?.user?.id) return { error: "Unauthorized" }

  const content = formData.get("content") as string || ""
  const video = formData.get("video") as string | null
  const image = formData.get("image") as string | null

  if (!video && !image && !content.trim()) {
    return { error: "Reel must have content or media" }
  }

  await prisma.post.create({
    data: {
      content: content || null,
      image,
      video,
      type: PostType.REEL,
      authorId: session.user.id,
    },
  })

  revalidatePath("/reels")
  revalidatePath("/profile")
  return { success: true }
}

export async function toggleReelLike(reelId: string) {
  const session = await auth()
  if (!session?.user?.id) return { error: "Unauthorized" }

  const existing = await prisma.like.findUnique({
    where: { userId_postId: { userId: session.user.id, postId: reelId } },
  })

  if (existing) {
    await prisma.like.delete({ where: { id: existing.id } })
  } else {
    await prisma.like.create({
      data: { userId: session.user.id, postId: reelId },
    })
  }

  revalidatePath("/reels")
  return { liked: !existing }
}
