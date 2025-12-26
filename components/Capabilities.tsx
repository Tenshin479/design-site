import capabilities from '../content/capabilities.json'

export default function Capabilities() {
  return (
    <div className="grid-12 py-16">
      <div className="col-span-12 md:col-span-4 uppercase tracking-tight">Services / What I Do</div>
      <div className="col-span-12 md:col-span-8">
        {capabilities.items.map((c, i) => (
          <div key={c} className="py-3 text-sm">
            <div>{c}</div>
            {i < capabilities.items.length - 1 && <div className="divider mt-3" />}
          </div>
        ))}
      </div>
    </div>
  )
}
