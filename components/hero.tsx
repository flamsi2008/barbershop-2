import Image from 'next/image'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { barbershop } from '@/data/barbershop'

export function Hero() {
  const { hero, booking, contacts } = barbershop

  return (
    <section id="top" className="relative overflow-hidden pt-24 md:pt-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 md:px-10 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p
              className="hero-line mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-primary"
              style={{ animationDelay: '0ms' }}
            >
              <span className="h-px w-10 bg-primary" aria-hidden="true" />
              {hero.eyebrow}
            </p>
            <h1 className="font-serif text-[clamp(3.25rem,10vw,8.5rem)] font-normal leading-[0.88] tracking-[-0.03em] text-balance">
              {hero.titleLines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <span
                    className={`hero-line ${i === 1 ? 'italic text-primary' : ''}`}
                    style={{ animationDelay: `${120 + i * 120}ms` }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          <div
            className="hero-line mt-12 grid gap-8 sm:grid-cols-2 sm:items-end"
            style={{ animationDelay: '520ms' }}
          >
            <p className="max-w-sm leading-relaxed text-muted-foreground text-pretty">{hero.description}</p>
            <div className="flex flex-wrap gap-3 sm:justify-end">
              <a
                href={booking.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-primary py-4 pl-7 pr-5 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
              >
                Записатися
                <span className="flex size-7 items-center justify-center rounded-full bg-primary-foreground/10 transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-4 text-sm transition-colors hover:border-foreground/40"
              >
                Ціни
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div
            className="hero-line grain relative aspect-[4/5] overflow-hidden rounded-sm"
            style={{ animationDelay: '300ms' }}
          >
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover transition-transform duration-[2s] hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-xs uppercase tracking-[0.2em]">
              <span>{barbershop.city}</span>
              <span className="text-foreground/70">{contacts.address}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-y border-border">
        <div className="mx-auto max-w-7xl px-5 py-12 md:px-10 md:py-16 lg:grid lg:grid-cols-12 lg:gap-10">
          <h2 className="font-serif text-3xl italic leading-tight text-primary lg:col-span-4 md:text-4xl">
            {barbershop.about.title}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80 text-pretty lg:col-span-7 lg:col-start-6 lg:mt-0 md:text-xl">
            {barbershop.about.text}
          </p>
        </div>
      </div>
    </section>
  )
}
