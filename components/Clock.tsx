'use client'
import { useEffect, useState } from 'react'

export default function Clock() {
  const [time, setTime] = useState<string>(new Date().toLocaleTimeString())
  useEffect(() => {
    const media = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)')
    const interval = setInterval(() => setTime(new Date().toLocaleTimeString()), media && media.matches ? 2000 : 1000)
    return () => clearInterval(interval)
  }, [])
  return <span>{time}</span>
}
