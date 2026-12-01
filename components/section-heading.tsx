import { Reveal } from '@/components/reveal'

type SectionHeadingProps = {
  index: string
  label: string
  title: string
  id: string
}

export function SectionHeading({ index, label, title, id }: SectionHeadingProps) {
  return (
    <Reveal className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
      <p className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
        <span className="text-primary">{index}</span>
        <span className="h-px w-8 bg-border" aria-hidden="true" />
        {label}
      </p>
      <h2
        id={id}
        className="font-serif text-[clamp(2.75rem,7vw,6rem)] font-normal leading-[0.9] tracking-[-0.03em] md:text-right"
      >
        {title}
      </h2>
    </Reveal>
  )
}
