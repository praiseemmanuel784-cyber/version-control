"use server"

import { prisma } from "@/lib/prisma"
import { PostType } from "@prisma/client"

const PAGE_SIZE = 10

export async function getFeedPage(cursor?: string) {
  const posts = await prisma.post.findMany({
    take: PAGE_SIZE + 1,
    ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
    where: { type: PostType.POST },
    orderBy: { createdAt: "desc" },
    include: {
      author: { select: { id: true, name: true, username: true, image: true } },
      likes: { select: { userId: true } },
      _count: { select: { likes: true, comments: true } },
    },
  })

  const hasMore = posts.length > PAGE_SIZE
  const items = hasMore ? posts.slice(0, PAGE_SIZE) : posts
  const nextCursor = hasMore ? items[items.length - 1].id : null

  const serialized = items.map((post) => ({
    ...post,
    createdAt: post.createdAt.toISOString(),
  }))

  return { posts: serialized, nextCursor }
}

export async function getCategoryPage(category: string, cursor?: string) {
  const posts = await prisma.post.findMany({
    take: PAGE_SIZE + 1,
    ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
    where: { category, type: PostType.POST },
    orderBy: { createdAt: "desc" },
    include: {
      author: { select: { id: true, name: true, username: true, image: true } },
      likes: { select: { userId: true } },
      _count: { select: { likes: true, comments: true } },
    },
  })

  const hasMore = posts.length > PAGE_SIZE
  const items = hasMore ? posts.slice(0, PAGE_SIZE) : posts
  const nextCursor = hasMore ? items[items.length - 1].id : null

  const serialized = items.map((post) => ({
    ...post,
    createdAt: post.createdAt.toISOString(),
  }))

  return { posts: serialized, nextCursor }
}

export async function getTrendingPage(cursor?: string) {
  const posts = await prisma.post.findMany({
    take: PAGE_SIZE + 1,
    ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
    where: { type: PostType.POST },
    orderBy: { likes: { _count: "desc" } },
    include: {
      author: { select: { id: true, name: true, username: true, image: true } },
      likes: { select: { userId: true } },
      _count: { select: { likes: true, comments: true } },
    },
  })

  const hasMore = posts.length > PAGE_SIZE
  const items = hasMore ? posts.slice(0, PAGE_SIZE) : posts
  const nextCursor = hasMore ? items[items.length - 1].id : null

  const serialized = items.map((post) => ({
    ...post,
    createdAt: post.createdAt.toISOString(),
  }))

  return { posts: serialized, nextCursor }
}
