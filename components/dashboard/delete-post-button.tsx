"use client"

import { useRouter } from "next/navigation"
import { deletePost } from "@/lib/actions/admin"
import { PiTrash } from "react-icons/pi"

export function DeletePostButton({ postId }: { postId: string }) {
  const router = useRouter()

  async function handleDelete() {
    if (!confirm("Delete this post? This action cannot be undone.")) return

    const result = await deletePost(postId)
    if (result?.success) {
      router.refresh()
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-error transition-all hover:bg-error/10"
    >
      <PiTrash size={14} />
      Delete
    </button>
  )
}
