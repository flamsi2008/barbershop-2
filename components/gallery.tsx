'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react'
import { barbershop } from '@/data/barbershop'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

const layout = [
  'md:col-span-7 aspect-[4/5] md:aspect-[7/6]',
  'md:col-span-5 aspect-[4/5]',
  'md:col-span-4 aspect-[4/5]',
  'md:col-span-4 aspect-[4/5] md:mt-16',
  'md:col-span-4 aspect-[4/5]',
  'md:col-span-12 aspect-[4/3] md:aspect-[21/9]',
]

export function Gallery() {
  const items = barbershop.gallery
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState<number | null>(null)

  const open = (index: number) => {
    setActive(index)
    dialogRef.current?.showModal()
  }

  const close = () => dialogRef.current?.close()

  const step = useCallback(
    (dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  )

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, step])

  const current = active !== null ? items[active] : null

  return (
    <section aria-labelledby="gallery-title" id="gallery" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading index="02" label="Портфоліо" title="Роботи" id="gallery-title" />

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-12 md:gap-6">
          {items.map((item, i) => (
            <Reveal
              as="li"
              key={item.src}
              delay={(i % 3) * 90}
              className={layout[i % layout.length]}
            >
              <button
                type="button"
                onClick={() => open(i)}
                className="group relative block size-full overflow-hidden rounded-sm bg-card text-left"
                aria-label={`Переглянути: ${item.caption}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-[transform,filter] duration-[1.2s] ease-out grayscale-[35%] group-hover:scale-[1.06] group-hover:grayscale-0"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                  <span className="font-serif text-2xl italic">{item.caption}</span>
                  <span className="flex size-10 items-center justify-center rounded-full border border-foreground/30 transition-all duration-500 group-hover:rotate-90 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <Plus className="size-4" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={current?.caption ?? 'Перегляд фото'}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-foreground backdrop:bg-background/95 backdrop:backdrop-blur-sm open:animate-in open:fade-in-0"
      >
        {current && (
          <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="flex items-center justify-between px-5 py-4 md:px-10">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {String((active ?? 0) + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </p>
              <button
                type="button"
                onClick={close}
                className="flex size-11 items-center justify-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary"
                aria-label="Закрити перегляд"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="animate-in fade-in-0 zoom-in-95 object-contain px-5 duration-500 md:px-24"
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-5 md:px-10">
              <button
                type="button"
                onClick={() => step(-1)}
                className="flex size-12 items-center justify-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary"
                aria-label="Попереднє фото"
              >
                <ChevronLeft className="size-5" />
              </button>
              <p className="font-serif text-2xl italic md:text-3xl">{current.caption}</p>
              <button
                type="button"
                onClick={() => step(1)}
                className="flex size-12 items-center justify-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary"
                aria-label="Наступне фото"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
