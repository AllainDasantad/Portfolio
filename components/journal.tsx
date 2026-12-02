import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const entries = [
  {
    period: '2024 — Present',
    title: 'Software Engineer',
    place: 'Independent · Remote',
    note: 'Designing and shipping full-stack products for small teams — from schema to interface to deployment.',
  },
  {
    period: '2022 — 2024',
    title: 'Full-stack Developer',
    place: 'Product Studio',
    note: 'Built customer-facing web apps and internal tools; introduced typed APIs and automated testing across projects.',
  },
  {
    period: '2020 — 2022',
    title: 'Junior Developer',
    place: 'Agency',
    note: 'Learned the craft on client sites and dashboards, and grew a lasting fondness for well-named variables.',
  },
]

const toolkit = [
  { group: 'Languages', items: 'TypeScript, JavaScript, Python, SQL' },
  { group: 'Frontend', items: 'React, Next.js, Tailwind CSS' },
  { group: 'Backend', items: 'Node.js, FastAPI, Postgres, Redis' },
  { group: 'Practice', items: 'Testing, CI/CD, Docker, Vercel' },
]

export function Journal() {
  return (
    <section id="journal" aria-labelledby="journal-title" className="border-t border-border py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          id="journal-title"
          index="III."
          label="Journal"
          title="Entries from the road so far."
        />

        <div className="grid gap-20 md:grid-cols-12 md:gap-16">
          <ol className="md:col-span-7">
            {entries.map((entry, i) => (
              <Reveal
                as="li"
                key={entry.period}
                delay={i * 120}
                className="grid gap-3 border-t border-border py-8 first:border-t-0 first:pt-0 sm:grid-cols-[160px_1fr] sm:gap-8"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass">
                  {entry.period}
                </p>
                <div>
                  <h3 className="font-serif text-2xl text-ivory">{entry.title}</h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-fog/70">
                    {entry.place}
                  </p>
                  <p className="mt-4 leading-relaxed text-pretty text-ivory/75">{entry.note}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal className="md:col-span-5" delay={200}>
            <div className="border border-border bg-storm/20 p-8 md:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-brass">
                The Toolkit
              </p>
              <dl className="mt-8 space-y-6">
                {toolkit.map((tool) => (
                  <div key={tool.group}>
                    <dt className="font-serif text-lg italic text-fog">{tool.group}</dt>
                    <dd className="mt-1 font-mono text-[13px] leading-relaxed text-ivory/85">
                      {tool.items}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
