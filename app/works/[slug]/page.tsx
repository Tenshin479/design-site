import Image from 'next/image'
import { getProjectBySlug, getProjectSlugs } from '../../../lib/content'

export async function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }))
}

export default function WorkDetail({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug)
  return (
    <main className="grid-12">
      <section className="col-span-12 md:col-span-8">
        <h1 className="text-4xl md:text-6xl tracking-tight">{project.title}</h1>
        <p className="mt-4 text-sm">{project.category} · {project.year}</p>
        <div className="mt-8">
          <Image src={project.hero} alt={project.title} width={1200} height={800} className="w-full h-auto" />
        </div>
        <p className="mt-8 text-sm leading-relaxed">{project.body}</p>
      </section>
    </main>
  )
}
