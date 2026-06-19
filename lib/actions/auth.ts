"use server"

import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"
import { signIn } from "@/lib/auth"
import { registerSchema, loginSchema } from "@/lib/validations/auth"

export async function registerUser(
  _prevState: { errors?: Record<string, string[]>; success?: boolean },
  formData: FormData
): Promise<{ errors?: Record<string, string[]>; success?: boolean }> {
  const validated = registerSchema.safeParse({
    name: formData.get("name"),
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
  })

  if (!validated.success) {
    return { errors: validated.error.flatten().fieldErrors }
  }

  const { name, username, email, password } = validated.data

  const existingUser = await prisma.user.findFirst({
    where: { OR: [{ email }, { username }] },
  })

  if (existingUser) {
    return {
      errors:
        existingUser.email === email
          ? { email: ["Email already in use"] }
          : { username: ["Username already taken"] },
    }
  }

  const hashedPassword = await bcrypt.hash(password, 12)

  await prisma.user.create({
    data: { name, username, email, password: hashedPassword },
  })

  return { success: true }
}

export async function loginUser(
  _prevState: { errors?: Record<string, string[]>; success?: boolean },
  formData: FormData
): Promise<{ errors?: Record<string, string[]>; success?: boolean }> {
  const validated = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  })

  if (!validated.success) {
    return { errors: validated.error.flatten().fieldErrors }
  }

  const { email, password } = validated.data

  try {
    const result = await signIn("credentials", { email, password, redirect: false })
    if (result?.error) {
      return { errors: { form: ["Invalid email or password"] } }
    }
    return { success: true }
  } catch {
    return { errors: { form: ["Something went wrong"] } }
  }
}
