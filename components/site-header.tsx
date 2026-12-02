const links = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#journal', label: 'Journal' },
  { href: '#contact', label: 'Contact' },
]

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 md:px-10 md:py-8"
      >
        <a
          href="#top"
          className="font-serif text-xl tracking-wide text-ivory transition-colors hover:text-brass"
        >
          A. Dasantad
        </a>
        <ul className="flex items-center gap-5 md:gap-9">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-fog transition-colors hover:text-ivory"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
