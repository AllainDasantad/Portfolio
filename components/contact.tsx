import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const channels = [
  { label: 'GitHub', value: 'AllainDasantad', href: 'https://github.com/AllainDasantad' },
  { label: 'Email', value: 'hello@allaindasantad.dev', href: 'mailto:hello@allaindasantad.dev' },
]

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden border-t border-border py-28 md:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-brass/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-4xl px-6 text-center md:px-10">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">
            IV. Correspondence
          </p>
          <h2
            id="contact-title"
            className="mt-6 font-serif text-5xl font-light leading-tight text-balance text-ivory md:text-7xl"
          >
            Leave a letter at the door.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-pretty text-ivory/75">
            Whether it is a project, a role, or a question about something I have built, I read
            every message and reply with care.
          </p>
        </Reveal>

        <Reveal delay={200}>
          <ul className="mx-auto mt-14 grid max-w-2xl gap-4 sm:grid-cols-2">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  target={channel.href.startsWith('http') ? '_blank' : undefined}
                  rel={channel.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group flex items-center justify-between border border-border px-6 py-5 text-left transition-colors duration-500 hover:border-brass/60 hover:bg-storm/30"
                >
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-brass">
                      {channel.label}
                    </span>
                    <span className="mt-1 block text-ivory">{channel.value}</span>
                  </span>
                  <ArrowUpRight
                    className="size-5 text-fog transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
