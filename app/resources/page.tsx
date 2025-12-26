import Resources from '../../components/Resources'

export default function ResourcesPage() {
  return (
    <main className="grid-12">
      <section className="col-span-12">
        <h1 className="text-5xl md:text-7xl tracking-tight uppercase">Resources</h1>
        <div className="mt-8">
          <Resources />
        </div>
      </section>
    </main>
  )
}
