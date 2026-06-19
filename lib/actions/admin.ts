"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

async function requireAdmin() {
  const session = await auth()
  if (session?.user?.role !== "admin") {
    throw new Error("Unauthorized")
  }
  return session
}

export async function banUser(userId: string) {
  await requireAdmin()

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { role: true },
  })

  if (user?.role === "admin") {
    return { error: "Cannot ban an admin" }
  }

  await prisma.user.update({
    where: { id: userId },
    data: { banned: true },
  })

  revalidatePath("/dashboard/users")
  return { success: true }
}

export async function unbanUser(userId: string) {
  await requireAdmin()

  await prisma.user.update({
    where: { id: userId },
    data: { banned: false },
  })

  revalidatePath("/dashboard/users")
  return { success: true }
}

export async function deletePost(postId: string) {
  await requireAdmin()

  await prisma.like.deleteMany({ where: { postId } })
  await prisma.post.delete({ where: { id: postId } })

  revalidatePath("/dashboard/posts")
  return { success: true }
}
