"use client"

import { useRouter } from "next/navigation"
import { markAllRead } from "@/lib/actions/notifications"
import { PiCheckCircle } from "react-icons/pi"

export function MarkAllReadButton() {
  const router = useRouter()

  return (
    <button
      onClick={async () => {
        await markAllRead()
        router.refresh()
      }}
      className="flex items-center gap-1.5 text-sm text-primary transition-colors hover:text-primary-hover"
    >
      <PiCheckCircle size={16} />
      Mark all as read
    </button>
  )
}
