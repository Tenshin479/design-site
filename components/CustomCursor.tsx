'use client'
import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const ref = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    const media = window.matchMedia('(pointer:fine)')
    if (!media.matches) return
    const el = ref.current
    if (!el) return
    let raf = 0
    const pos = { x: 0, y: 0 }
    const move = (e: MouseEvent) => {
      pos.x = e.clientX
      pos.y = e.clientY
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate(${pos.x}px, ${pos.y}px)`
      })
    }
    window.addEventListener('mousemove', move)
    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])
  return <div aria-hidden className="cursor-circle" ref={ref} />
}
