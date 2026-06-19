"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"
import { revalidatePath } from "next/cache"

const updateProfileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(50),
  bio: z.string().max(160, "Bio must be under 160 characters").optional(),
  image: z.string().optional(),
})

export async function updateProfile(formData: FormData) {
  const session = await auth()
  if (!session?.user?.id) return { error: "Unauthorized" }

  const validated = updateProfileSchema.safeParse({
    name: formData.get("name"),
    bio: formData.get("bio") || undefined,
    image: formData.get("image") || undefined,
  })

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors }
  }

  const data: Record<string, string | null> = {
    name: validated.data.name,
    bio: validated.data.bio ?? null,
  }

  if (validated.data.image) {
    data.image = validated.data.image
  }

  await prisma.user.update({
    where: { id: session.user.id },
    data,
  })

  revalidatePath("/profile")
  revalidatePath(`/profile/${session.user.id}`)
  return { success: true }
}
