"use client"

import { usePathname } from "next/navigation"

export function ReelsLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isReels = pathname.startsWith("/reels")

  return (
    <main
      className={
        isReels
          ? "flex-1 lg:pl-[260px] overflow-hidden"
          : "flex-1 lg:pl-[260px]"
      }
    >
      <div className={isReels ? "h-dvh" : "mx-auto max-w-2xl px-4 py-6"}>
        {children}
      </div>
    </main>
  )
}
