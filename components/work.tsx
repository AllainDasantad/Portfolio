import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

const projects = [
  {
    number: '01',
    year: '2025',
    title: 'Ledger',
    subtitle: 'A personal finance engine built for clarity',
    image: '/images/project-ledger.png',
    alt: 'A brass desk lamp lighting a laptop beside a rain-streaked window',
    role: 'Lead Engineer',
    stack: ['Next.js', 'TypeScript', 'Postgres', 'Drizzle'],
    problem:
      'Budgeting tools tend to bury people in charts. The goal was a ledger that reads like a well-kept notebook.',
    approach:
      'Designed an append-only transaction model with server-side reconciliation, streamed summaries, and an interface built around plain language.',
    outcome: 'Sub-100ms page loads and a 40% reduction in sync errors versus the prior prototype.',
    href: 'https://github.com/AllainDasantad',
  },
  {
    number: '02',
    year: '2024',
    title: 'Nightline',
    subtitle: 'Real-time transit arrivals for late-night commuters',
    image: '/images/project-transit.png',
    alt: 'An empty iron-and-glass tram platform in the fog at night',
    role: 'Full-stack Engineer',
    stack: ['React', 'Node.js', 'WebSockets', 'Redis'],
    problem:
      'Night routes run sparsely and unreliably; riders need trustworthy arrival times when it matters most.',
    approach:
      'Built a streaming ingestion service that normalizes live feeds, caches predictions, and pushes updates to clients over WebSockets.',
    outcome: 'Updates delivered in under two seconds, with graceful offline fallback.',
    href: 'https://github.com/AllainDasantad',
  },
  {
    number: '03',
    year: '2023',
    title: 'Archive',
    subtitle: 'Search and cataloguing for a digital reading room',
    image: '/images/project-archive.png',
    alt: 'A quiet library reading room lit by a single amber lamp',
    role: 'Backend Engineer',
    stack: ['Python', 'FastAPI', 'Elasticsearch', 'Docker'],
    problem:
      'Thousands of scanned documents were unsearchable, scattered across folders with inconsistent metadata.',
    approach:
      'Developed an OCR ingestion pipeline, a normalized metadata schema, and a full-text search API with faceted filtering.',
    outcome: 'Turned an unindexed collection into a searchable archive with relevance-ranked results.',
    href: 'https://github.com/AllainDasantad',
  },
]

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="border-t border-border bg-gradient-to-b from-midnight via-[#131e27] to-midnight py-28 md:py-40"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          id="work-title"
          index="II."
          label="Selected Work"
          title="Case studies from the workshop."
        />

        <ol className="space-y-28 md:space-y-40">
          {projects.map((project, i) => (
            <li key={project.title}>
              <article
                aria-labelledby={`project-${project.number}`}
                className="grid items-center gap-10 md:grid-cols-12 md:gap-14"
              >
                <Reveal
                  className={cn('md:col-span-7', i % 2 === 1 && 'md:order-2')}
                >
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative block aspect-[16/10] overflow-hidden"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(min-width: 768px) 58vw, 100vw"
                      className="object-cover grayscale-[60%] transition-all duration-[1500ms] ease-out group-hover:scale-[1.03] group-hover:grayscale-[20%]"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-storm/25 mix-blend-multiply" />
                    <div aria-hidden="true" className="absolute inset-0 ring-1 ring-inset ring-ivory/10" />
                  </a>
                </Reveal>

                <Reveal
                  className={cn('md:col-span-5', i % 2 === 1 && 'md:order-1')}
                  delay={150}
                >
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em]">
                    <span className="border border-brass/50 px-2 py-1 text-brass">
                      No. {project.number}
                    </span>
                    <span className="text-fog/80">{project.year}</span>
                    <span aria-hidden="true" className="text-fog/40">
                      /
                    </span>
                    <span className="text-fog/80">{project.role}</span>
                  </div>

                  <h3
                    id={`project-${project.number}`}
                    className="mt-6 font-serif text-4xl font-light text-ivory md:text-5xl"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-2 font-serif text-xl italic text-fog">{project.subtitle}</p>

                  <dl className="mt-8 space-y-5 text-[15px] leading-relaxed">
                    {[
                      ['Problem', project.problem],
                      ['Approach', project.approach],
                      ['Outcome', project.outcome],
                    ].map(([term, desc]) => (
                      <div key={term} className="grid grid-cols-[88px_1fr] gap-4">
                        <dt className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-rose">
                          {term}
                        </dt>
                        <dd className="text-pretty text-ivory/80">{desc}</dd>
                      </div>
                    ))}
                  </dl>

                  <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="border border-border px-2.5 py-1 font-mono text-[11px] text-fog"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-ivory transition-colors hover:text-brass"
                  >
                    Read the source
                    <ArrowUpRight
                      className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </Reveal>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
