import { ArrowUpRight } from 'lucide-react'
import { barbershop } from '@/data/barbershop'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function Contacts() {
  const { contacts, booking } = barbershop
  const channels = [booking.telegram, booking.instagram]

  return (
    <section aria-labelledby="contacts-title" id="contacts" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading index="03" label="Запис і контакти" title="Контакти" id="contacts-title" />

        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <Reveal className="flex flex-col gap-4 lg:col-span-7">
            <p className="mb-4 max-w-md text-muted-foreground leading-relaxed">
              Оберіть зручний месенджер, напишіть бажану послугу й час — ми підтвердимо запис.
            </p>
            {channels.map((channel) => (
              <a
                key={channel.url}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative isolate flex items-center justify-between overflow-hidden border-t border-border py-8 last:border-b md:py-10"
              >
                <span
                  className="absolute inset-0 -z-10 origin-left scale-x-0 bg-primary transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <span className="flex flex-col gap-1 transition-[padding,color] duration-500 group-hover:pl-4 group-hover:text-primary-foreground">
                  <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground transition-colors group-hover:text-primary-foreground/70">
                    Записатися через
                  </span>
                  <span className="font-serif text-5xl leading-none md:text-7xl">{channel.label}</span>
                  <span className="text-sm">{channel.handle}</span>
                </span>
                <span className="mr-0 flex size-14 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:mr-4 group-hover:rotate-45 group-hover:border-primary-foreground group-hover:text-primary-foreground md:size-20">
                  <ArrowUpRight className="size-6" aria-hidden="true" />
                </span>
              </a>
            ))}
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-12 lg:col-span-4 lg:col-start-9">
            <div>
              <h3 className="mb-4 text-xs uppercase tracking-[0.3em] text-primary">Адреса</h3>
              <address className="not-italic">
                <p className="font-serif text-3xl leading-tight">{contacts.address}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {barbershop.city} · {contacts.addressNote}
                </p>
              </address>
              <a
                href={contacts.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-primary hover:text-primary"
              >
                Відкрити на мапі
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>

            <div>
              <h3 className="mb-4 text-xs uppercase tracking-[0.3em] text-primary">Графік роботи</h3>
              <dl className="flex flex-col">
                {contacts.schedule.map((row) => (
                  <div key={row.days} className="flex justify-between border-b border-border py-3">
                    <dt className="text-muted-foreground">{row.days}</dt>
                    <dd className="tabular-nums">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="mb-4 text-xs uppercase tracking-[0.3em] text-primary">Телефон</h3>
              <a href={contacts.phoneHref} className="font-serif text-3xl transition-colors hover:text-primary">
                {contacts.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
