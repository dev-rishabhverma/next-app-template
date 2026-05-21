"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"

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
        <Button
          key={option}
          type="button"
          size="sm"
          variant={mounted && theme === option ? "default" : "ghost"}
          aria-pressed={mounted && theme === option}
          className="h-7 px-3 capitalize"
          onClick={() => setTheme(option)}
        >
          {option}
        </Button>
      ))}
    </div>
  )
}
