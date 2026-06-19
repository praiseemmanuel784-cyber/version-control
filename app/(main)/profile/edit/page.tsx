import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { EditProfileForm } from "./form"

export default async function EditProfilePage() {
  const session = await auth()
  if (!session?.user) redirect("/login")

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, bio: true, image: true },
  })

  if (!user) redirect("/home")

  return <EditProfileForm user={user} />
}
