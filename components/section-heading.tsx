import { Reveal } from '@/components/reveal'

type SectionHeadingProps = {
  id: string
  index: string
  label: string
  title: string
}

export function SectionHeading({ id, index, label, title }: SectionHeadingProps) {
  return (
    <Reveal className="mb-14 md:mb-20">
      <p className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.3em] text-brass">
        <span>{index}</span>
        <span aria-hidden="true" className="h-px w-10 bg-brass/50" />
        <span>{label}</span>
      </p>
      <h2
        id={id}
        className="mt-5 max-w-2xl font-serif text-4xl font-light leading-tight text-balance text-ivory md:text-5xl"
      >
        {title}
      </h2>
    </Reveal>
  )
}
