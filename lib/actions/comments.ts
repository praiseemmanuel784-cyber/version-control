"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const createCommentSchema = z.object({
  content: z.string().min(1, "Comment cannot be empty").max(500, "Comment is too long"),
  postId: z.string(),
})

export async function getComments(postId: string) {
  const comments = await prisma.comment.findMany({
    where: { postId },
    orderBy: { createdAt: "desc" },
    include: {
      author: { select: { id: true, name: true, username: true, image: true } },
    },
  })

  return comments.map((c) => ({
    ...c,
    createdAt: c.createdAt.toISOString(),
  }))
}

export async function createComment(formData: FormData) {
  const session = await auth()
  if (!session?.user?.id) return { error: "Unauthorized" }

  const validated = createCommentSchema.safeParse({
    content: formData.get("content") || "",
    postId: formData.get("postId") || "",
  })

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors }
  }

  await prisma.comment.create({
    data: {
      content: validated.data.content,
      postId: validated.data.postId,
      authorId: session.user.id,
    },
  })

  revalidatePath(`/thread/${validated.data.postId}`)
  return { success: true }
}
