"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function getUnreadCount() {
  const session = await auth()
  if (!session?.user?.id) return 0

  return prisma.notification.count({
    where: { recipientId: session.user.id, read: false },
  })
}

export async function getNotifications() {
  const session = await auth()
  if (!session?.user?.id) return []

  return prisma.notification.findMany({
    where: { recipientId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
    include: {
      actor: { select: { id: true, name: true, username: true, image: true } },
      post: { select: { id: true, content: true } },
    },
  })
}

export async function markAllRead() {
  const session = await auth()
  if (!session?.user?.id) return

  await prisma.notification.updateMany({
    where: { recipientId: session.user.id, read: false },
    data: { read: true },
  })

  revalidatePath("/notifications")
}

export async function createNotification({
  type,
  recipientId,
  actorId,
  postId,
}: {
  type: string
  recipientId: string
  actorId: string
  postId?: string
}) {
  if (recipientId === actorId) return

  await prisma.notification.create({
    data: { type, recipientId, actorId, postId },
  })

  revalidatePath("/notifications")
}
