import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { PiChartBarDuotone, PiUsersDuotone, PiNoteDuotone, PiArrowLeft, PiSparkleDuotone } from "react-icons/pi"
import { ThemeToggle } from "@/components/theme-toggle"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (session?.user?.role !== "admin") {
    redirect("/home")
  }

  const navItems = [
    { href: "/dashboard", label: "Overview", icon: PiChartBarDuotone },
    { href: "/dashboard/users", label: "Users", icon: PiUsersDuotone },
    { href: "/dashboard/posts", label: "Posts", icon: PiNoteDuotone },
  ]

  return (
    <div className="flex min-h-screen">
      <aside className="fixed left-0 top-0 flex h-screen w-[240px] flex-col border-r border-border-subtle bg-background-secondary max-lg:hidden">
        <div className="px-5 py-6">
          <Link href="/dashboard" className="flex items-center gap-2">
            <PiSparkleDuotone size={20} className="text-primary" />
            <span className="text-base font-bold text-text-primary">Dashboard</span>
          </Link>
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-text-secondary transition-all hover:bg-surface-elevated hover:text-text-primary"
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-border-subtle p-4">
          <div className="mb-3">
            <ThemeToggle />
          </div>
          <Link
            href="/home"
            className="flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-primary"
          >
            <PiArrowLeft size={16} />
            Back to app
          </Link>
        </div>
      </aside>

      <main className="flex-1 lg:pl-[240px]">
        <div className="mx-auto max-w-5xl px-6 py-8">
          {children}
        </div>
      </main>
    </div>
  )
}
