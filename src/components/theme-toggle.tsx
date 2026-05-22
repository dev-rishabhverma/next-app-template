"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

const themes = ["light", "dark", "system"] as const

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div
      className="bg-background inline-flex rounded-md border p-1"
      aria-label="Theme"
    >
      {themes.map(option => (
        <button
          key={option}
          type="button"
          aria-pressed={mounted && theme === option}
          className="hover:bg-muted aria-pressed:bg-primary aria-pressed:text-primary-foreground h-7 rounded-sm px-3 text-xs font-medium capitalize transition-colors"
          onClick={() => setTheme(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}
