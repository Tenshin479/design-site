import resources from '../content/resources.json'

export default function Resources() {
  return (
    <div className="grid-12 py-16">
      {resources.items.map((r) => (
        <a
          key={r.id}
          href={r.url}
          target="_blank"
          className="col-span-12 md:col-span-4 border border-line p-6 hover:-translate-y-0.5 transition-transform"
        >
          <div className="text-xl tracking-tight">{r.name}</div>
          <div className="mt-2 text-sm">{r.summary}</div>
          <div className="mt-4 text-sm underline">查看详情 →</div>
        </a>
      ))}
    </div>
  )
}
