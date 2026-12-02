import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const facts = [
  { label: 'Based in', value: 'Philippines · Remote' },
  { label: 'Focus', value: 'Full-stack web systems' },
  { label: 'Currently', value: 'Open to new work' },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          id="about-title"
          index="I."
          label="Preface"
          title="A note on how I work, written by lamplight."
        />

        <div className="grid gap-14 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <figure className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/about-window.png"
                alt="A rain-covered window overlooking foggy rooftops and chimneys at night"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover grayscale-[35%]"
              />
              <div aria-hidden="true" className="absolute inset-0 ring-1 ring-inset ring-ivory/10" />
            </figure>
            <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-fog/70">
              Fig. 1 — View from the study, 23:47
            </figcaption>
          </Reveal>

          <div className="md:col-span-7 md:pt-6">
            <Reveal className="space-y-6 text-lg leading-relaxed text-pretty text-ivory/80" delay={150}>
              <p>
                <span className="float-left mr-3 mt-1 font-serif text-7xl leading-[0.8] text-brass">
                  I
                </span>
                {
                  "'m a software engineer who cares about the parts of a product most people never see — the data models, the failure modes, the small decisions that decide whether a system ages gracefully."
                }
              </p>
              <p>
                I work across the stack with TypeScript, React, and Next.js on the front, and
                Node, Postgres, and the cloud behind it. I prefer clear interfaces over clever
                ones, and I write code as if the next person to read it is tired and it is late.
              </p>
              <p className="font-serif text-2xl italic leading-snug text-ivory">
                {'"Good software, like a well-built street, should still be standing in the rain."'}
              </p>
            </Reveal>

            <Reveal delay={300}>
              <dl className="mt-14 grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-brass">
                      {fact.label}
                    </dt>
                    <dd className="mt-2 text-ivory">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
