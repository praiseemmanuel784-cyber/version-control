import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { getUnreadCount } from "@/lib/actions/notifications"
import { PiHouseDuotone, PiCompassDuotone, PiSparkleDuotone, PiUserDuotone, PiSignOut, PiGaugeDuotone, PiBellDuotone, PiBriefcase, PiFilmStrip } from "react-icons/pi"
import { ThemeToggle } from "@/components/theme-toggle"
import { ReelsLayoutClient } from "@/components/reels/reels-layout-client"

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  const unreadCount = await getUnreadCount()

  return (
    <div className="flex min-h-screen">
      <aside className="fixed left-0 top-0 flex h-screen w-[260px] flex-col border-r border-border-subtle bg-background/80 backdrop-blur-lg max-lg:hidden">
        <div className="px-6 py-8">
          <Link href="/home" className="flex items-center gap-2">
            <PiSparkleDuotone size={24} className="text-primary" />
            <span className="text-xl font-bold text-text-primary">Praiseken</span>
          </Link>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-3">
          <Link
            href="/home"
            className="flex items-center gap-4 rounded-lg px-4 py-3 text-text-secondary transition-all hover:bg-surface-elevated hover:text-text-primary"
          >
            <PiHouseDuotone size={22} />
            <span className="text-sm font-medium">Home</span>
          </Link>
          <Link
            href="/explore"
            className="flex items-center gap-4 rounded-lg px-4 py-3 text-text-secondary transition-all hover:bg-surface-elevated hover:text-text-primary"
          >
            <PiCompassDuotone size={22} />
            <span className="text-sm font-medium">Explore</span>
          </Link>
          <Link
            href="/profile"
            className="flex items-center gap-4 rounded-lg px-4 py-3 text-text-secondary transition-all hover:bg-surface-elevated hover:text-text-primary"
          >
            <PiUserDuotone size={22} />
            <span className="text-sm font-medium">Profile</span>
          </Link>
          <Link
            href="/reels"
            className="flex items-center gap-4 rounded-lg px-4 py-3 text-text-secondary transition-all hover:bg-surface-elevated hover:text-text-primary"
          >
            <PiFilmStrip size={22} />
            <span className="text-sm font-medium">Reels</span>
          </Link>
          <Link
            href="/notifications"
            className="flex items-center gap-4 rounded-lg px-4 py-3 text-text-secondary transition-all hover:bg-surface-elevated hover:text-text-primary"
          >
            <span className="relative">
              <PiBellDuotone size={22} />
              {unreadCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </span>
            <span className="text-sm font-medium">Notifications</span>
          </Link>
          <Link
            href="/portfolio"
            className="flex items-center gap-4 rounded-lg px-4 py-3 text-text-secondary transition-all hover:bg-surface-elevated hover:text-text-primary"
          >
            <PiBriefcase size={22} />
            <span className="text-sm font-medium">Portfolio</span>
          </Link>
          {session.user.role === "admin" && (
            <Link
              href="/dashboard"
              className="flex items-center gap-4 rounded-lg px-4 py-3 text-text-secondary transition-all hover:bg-surface-elevated hover:text-text-primary"
            >
              <PiGaugeDuotone size={22} />
              <span className="text-sm font-medium">Dashboard</span>
            </Link>
          )}
        </nav>

        <div className="border-t border-border-subtle p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-elevated text-sm font-medium text-text-primary">
                {session.user.name?.[0]?.toUpperCase() || "U"}
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">{session.user.name}</p>
                <p className="text-xs text-text-muted">@{session.user.username}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <ThemeToggle />
              <form action="/api/auth/signout" method="POST">
                <button
                  type="submit"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-surface-elevated hover:text-text-primary"
                >
                  <PiSignOut size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </aside>

      <ReelsLayoutClient>{children}</ReelsLayoutClient>

      <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around border-t border-border-subtle bg-surface-glass px-4 py-3 backdrop-blur-lg lg:hidden">
        <Link href="/home" className="flex flex-col items-center gap-0.5 text-primary">
          <PiHouseDuotone size={22} />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        <Link href="/reels" className="flex flex-col items-center gap-0.5 text-text-muted">
          <PiFilmStrip size={22} />
          <span className="text-[10px] font-medium">Reels</span>
        </Link>
        <Link href="/explore" className="flex flex-col items-center gap-0.5 text-text-muted">
          <PiCompassDuotone size={22} />
          <span className="text-[10px] font-medium">Explore</span>
        </Link>
        <Link href="/profile" className="flex flex-col items-center gap-0.5 text-text-muted">
          <PiUserDuotone size={22} />
          <span className="text-[10px] font-medium">Profile</span>
        </Link>
      </nav>
    </div>
  )
}
