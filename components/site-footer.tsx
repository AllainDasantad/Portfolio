export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 font-mono text-[10px] uppercase tracking-[0.25em] text-fog/70 sm:flex-row sm:items-center sm:justify-between md:px-10">
        <p>© {new Date().getFullYear()} Allain Dasantad</p>
        <p>Written after midnight · Set in Cormorant &amp; Inter</p>
      </div>
    </footer>
  )
}
