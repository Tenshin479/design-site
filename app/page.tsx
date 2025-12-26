import Hero from '../components/Hero'
import Capabilities from '../components/Capabilities'
import Projects from '../components/Projects'
import Resources from '../components/Resources'

export default function Page() {
  return (
    <main className="grid-12">
      <section className="col-span-12">
        <Hero />
      </section>
      <section className="col-span-12">
        <Projects />
      </section>
      <section className="col-span-12">
        <Capabilities />
      </section>
      <section className="col-span-12">
        <Resources />
      </section>
    </main>
  )
}
