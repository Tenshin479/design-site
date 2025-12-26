'use client'
import Link from 'next/link'
import Image from 'next/image'
import { getProjects } from '../lib/content-client'
import { useState, useMemo } from 'react'

export default function Projects() {
  const projects = getProjects()
  const [filter, setFilter] = useState('All')
  const [preview, setPreview] = useState<{ src: string; title: string } | null>(null)

  const categories = useMemo(() => {
    const cats = new Set(projects.map((p) => p.category))
    return ['All', ...Array.from(cats)]
  }, [projects])

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return projects
    return projects.filter((p) => p.category === filter)
  }, [filter, projects])

  return (
    <div>
      <div className="flex gap-4 mb-8 text-sm uppercase">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`${filter === cat ? 'opacity-100 underline' : 'opacity-50 hover:opacity-100'} transition-all`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredProjects.map((p, idx) => (
        <div
          key={p.slug}
          className="grid-12 py-4 border-t border-[var(--line)] first:border-t-0"
          onMouseEnter={() => setPreview({ src: p.thumbnail, title: p.title })}
          onMouseLeave={() => setPreview(null)}
        >
          <div className="col-span-2 text-sm text-[var(--line)]">{String(idx + 1).padStart(2, '0')}</div>
          <div className="col-span-6 text-3xl md:text-4xl tracking-tight font-serif">
            <Link href={`/works/${p.slug}`} className="hover:opacity-70 transition-opacity">
              {p.title}
            </Link>
          </div>
          <div className="col-span-2 text-sm">{p.category}</div>
          <div className="col-span-2 text-sm text-right">{p.year}</div>
        </div>
      ))}
      {preview && (
        <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50">
          <Image src={preview.src} alt={preview.title} width={480} height={320} className="w-[480px] h-auto shadow-2xl" />
        </div>
      )}
    </div>
  )
}

