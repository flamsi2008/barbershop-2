import { barbershop } from '@/data/barbershop'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="overflow-hidden border-t border-border">
      <div className="mx-auto max-w-7xl px-5 pt-16 md:px-10">
        <p
          className="select-none font-serif text-[clamp(5rem,22vw,20rem)] leading-[0.8] tracking-[-0.04em] text-foreground/[0.06]"
          aria-hidden="true"
        >
          {barbershop.name}
        </p>
        <div className="flex flex-col gap-4 border-t border-border py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {barbershop.name} · {barbershop.tagline}, {barbershop.city}
          </p>
          <ul className="flex gap-6">
            {[barbershop.booking.instagram, barbershop.booking.telegram].map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
