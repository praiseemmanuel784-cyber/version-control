"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"
import { revalidatePath } from "next/cache"
import { createNotification } from "./notifications"

const createPostSchema = z.object({
  content: z.string().max(500, "Post is too long").default(""),
  image: z.string().optional(),
  video: z.string().optional(),
}).refine((data) => data.content || data.image || data.video, {
  message: "Post must have content or media",
})

export async function createPost(formData: FormData) {
  const session = await auth()
  if (!session?.user?.id) return { error: "Unauthorized" }

  const validated = createPostSchema.safeParse({
    content: formData.get("content") || "",
    image: formData.get("image") || undefined,
    video: formData.get("video") || undefined,
  })

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors }
  }

  await prisma.post.create({
    data: {
      content: validated.data.content,
      image: validated.data.image || null,
      video: validated.data.video || null,
      authorId: session.user.id,
    },
  })

  revalidatePath("/home")
  revalidatePath("/profile")
  return { success: true }
}

export async function deletePost(postId: string) {
  const session = await auth()
  if (!session?.user?.id) return { error: "Unauthorized" }

  const post = await prisma.post.findUnique({
    where: { id: postId },
    select: { authorId: true },
  })

  if (!post || post.authorId !== session.user.id) {
    return { error: "Not authorized to delete this post" }
  }

  await prisma.post.delete({ where: { id: postId } })

  revalidatePath("/home")
  revalidatePath("/profile")
  return { success: true }
}

export async function toggleLike(postId: string) {
  const session = await auth()
  if (!session?.user?.id) return { error: "Unauthorized" }

  const existing = await prisma.like.findUnique({
    where: { userId_postId: { userId: session.user.id, postId } },
  })

  if (existing) {
    await prisma.like.delete({ where: { id: existing.id } })
  } else {
    const post = await prisma.post.findUnique({
      where: { id: postId },
      select: { authorId: true },
    })

    await prisma.like.create({
      data: { userId: session.user.id, postId },
    })

    if (post) {
      await createNotification({
        type: "like",
        recipientId: post.authorId,
        actorId: session.user.id,
        postId,
      })
    }
  }

  revalidatePath("/home")
  revalidatePath("/profile")
  revalidatePath(`/thread/${postId}`)
  return { liked: !existing }
}
