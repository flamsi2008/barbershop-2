'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { barbershop } from '@/data/barbershop'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500',
        scrolled || open
          ? 'border-b border-border bg-background/80 backdrop-blur-md'
          : 'border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-10">
        <a href="#top" className="flex items-baseline gap-2" onClick={close}>
          <span className="font-serif text-2xl font-medium tracking-tight">{barbershop.name}</span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            {barbershop.tagline}
          </span>
        </a>

        <nav aria-label="Основна навігація" className="hidden md:block">
          <ul className="flex items-center gap-10">
            {barbershop.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group relative text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={barbershop.booking.telegram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full border border-primary/60 px-5 py-2.5 text-sm text-primary transition-colors duration-300 hover:bg-primary hover:text-primary-foreground md:inline-flex"
        >
          Записатися
        </a>

        <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Закрити меню' : 'Відкрити меню'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          'fixed inset-x-0 top-16 bottom-0 bg-background transition-[opacity,visibility] duration-300 md:hidden',
          open ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <nav aria-label="Мобільна навігація" className="flex h-full flex-col justify-between px-5 pb-10 pt-8">
          <ul className="flex flex-col">
            {barbershop.navigation.map((item, i) => (
              <li key={item.href} className="border-b border-border">
                <a
                  href={item.href}
                  onClick={close}
                  className="flex items-baseline justify-between py-5 font-serif text-4xl"
                >
                  {item.label}
                  <span className="font-sans text-xs text-muted-foreground">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <a
              href={barbershop.booking.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="rounded-full bg-primary py-4 text-center text-primary-foreground"
            >
              Записатися в Telegram
            </a>
            <a
              href={barbershop.booking.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="rounded-full border border-border py-4 text-center"
            >
              Записатися в Instagram
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
