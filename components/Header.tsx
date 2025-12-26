import Link from 'next/link'
import site from '../content/site.json'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  return (
    <header className="grid-12 py-6">
      <div className="col-span-6">
        <div className="uppercase font-semibold tracking-tight">{site.title} ©{new Date().getFullYear()}</div>
      </div>
      <nav className="col-span-6 flex justify-end gap-6 text-sm items-center">
        <Link href="/">Works</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <ThemeToggle />
      </nav>
    </header>
  )
}

