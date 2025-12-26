import { getAbout } from '../../lib/content'

export default function AboutPage() {
  const about = getAbout()
  return (
    <main className="grid-12">
      <section className="col-span-12 md:col-span-8">
        <h1 className="text-5xl md:text-7xl tracking-tight uppercase">About</h1>
        <div className="mt-8 whitespace-pre-line text-sm leading-relaxed">{about}</div>
      </section>
    </main>
  )
}
