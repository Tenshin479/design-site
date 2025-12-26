'use client'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) return <span className="text-sm uppercase opacity-0">Theme</span>

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="uppercase text-sm hover:opacity-70 transition-opacity"
    >
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  )
}
