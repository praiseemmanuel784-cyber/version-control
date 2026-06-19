"use client"

import { useRouter } from "next/navigation"
import { banUser, unbanUser } from "@/lib/actions/admin"
import { PiProhibit, PiProhibitInset } from "react-icons/pi"

export function BanButton({
  userId,
  banned,
}: {
  userId: string
  banned: boolean
}) {
  const router = useRouter()

  async function handleToggle() {
    const result = banned
      ? await unbanUser(userId)
      : await banUser(userId)

    if (result?.success) {
      router.refresh()
    }
  }

  return (
    <button
      onClick={handleToggle}
      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
        banned
          ? "bg-success/10 text-success hover:bg-success/20"
          : "bg-error/10 text-error hover:bg-error/20"
      }`}
    >
      {banned ? (
        <>
          <PiProhibitInset size={14} />
          Unban
        </>
      ) : (
        <>
          <PiProhibit size={14} />
          Ban
        </>
      )}
    </button>
  )
}
