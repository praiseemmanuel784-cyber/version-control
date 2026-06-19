"use client"

import { useTheme } from "@/components/theme-provider"
import { PiSun, PiMoon } from "react-icons/pi"

export function ThemeToggle() {
  const { theme, toggle } = useTheme()

  return (
    <button
      onClick={toggle}
      className="flex h-9 w-9 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-surface-elevated hover:text-text-primary"
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? <PiSun size={18} /> : <PiMoon size={18} />}
    </button>
  )
}
