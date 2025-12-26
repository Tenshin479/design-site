import site from '../content/site.json'

export default function Footer() {
  return (
    <footer className="grid-12 py-12">
      <div className="col-span-12 md:col-span-8">
        <div className="text-5xl md:text-7xl tracking-tight uppercase">{site.cta}</div>
      </div>
      <div className="col-span-6 md:col-span-4 flex items-end justify-between mt-8">
        <div className="text-sm">
          <a className="underline mr-4" href={site.socials.behance} target="_blank">Behance</a>
          <a className="underline mr-4" href={site.socials.instagram} target="_blank">Instagram</a>
          <a className="underline" href={site.socials.github} target="_blank">GitHub</a>
        </div>
        <div className="text-xs text-right">© {new Date().getFullYear()} {site.title}</div>
      </div>
    </footer>
  )
}
