import Link from "next/link"
import { auth } from "@/lib/auth"
import { ThemeToggle } from "@/components/theme-toggle"
import { PiHouse, PiCompass, PiSparkleDuotone, PiBriefcase } from "react-icons/pi"

export default async function LandingPage() {
  const session = await auth()

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-border-subtle">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <PiSparkleDuotone size={24} className="text-primary" />
            <span className="text-xl font-bold text-text-primary">Praiseken</span>
          </div>
          <nav className="flex items-center gap-2">
            <Link
              href="/portfolio"
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary"
            >
              <PiBriefcase size={16} />
              <span className="hidden sm:inline">Portfolio</span>
            </Link>
            <ThemeToggle />
            {session ? (
              <Link
                href="/home"
                className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white shadow-glow transition-all hover:bg-primary-hover"
              >
                Go to Feed
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white shadow-glow transition-all hover:bg-primary-hover"
                >
                  Sign up
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 shadow-glow">
              <PiSparkleDuotone size={40} className="text-primary" />
            </div>
          </div>
          <h1 className="mb-6 text-4xl font-bold leading-tight text-text-primary sm:text-5xl">
            Share your thoughts with the world
          </h1>
          <p className="mb-10 text-lg text-text-secondary">
            Praiseken is a modern social platform where ideas flow freely.
            Connect, share, and discover conversations that matter.
          </p>
          <div className="flex items-center justify-center gap-4">
            {!session && (
              <Link
                href="/register"
                className="rounded-full bg-primary px-8 py-3 text-base font-medium text-white shadow-glow transition-all hover:bg-primary-hover"
              >
                Get Started
              </Link>
            )}
            <Link
              href={session ? "/home" : "/explore"}
              className="rounded-full border border-border-subtle bg-surface-glass px-8 py-3 text-base font-medium text-text-primary backdrop-blur-md transition-all hover:bg-surface-elevated"
            >
              {session ? "View Feed" : "Explore"}
            </Link>
          </div>
        </div>
      </main>

      <footer className="border-t border-border-subtle py-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <p className="text-sm text-text-muted">&copy; 2026 Praiseken</p>
          <div className="flex items-center gap-6 text-sm text-text-muted">
            <span className="flex items-center gap-1">
              <PiHouse size={14} /> Home
            </span>
            <span className="flex items-center gap-1">
              <PiCompass size={14} /> Explore
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
