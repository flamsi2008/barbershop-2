import { barbershop } from '@/data/barbershop'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const priceFormatter = new Intl.NumberFormat('uk-UA')

export function Services() {
  return (
    <section aria-labelledby="services-title" id="services" className="py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading index="01" label="Послуги та ціни" title="Послуги" id="services-title" />

        <div className="flex flex-col gap-16 md:gap-24">
          {barbershop.serviceCategories.map((category, ci) => (
            <div key={category.id} className="grid gap-6 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:col-span-3">
                <h3 className="sticky top-28 flex items-baseline gap-3 font-serif text-3xl italic md:text-4xl">
                  <span className="font-sans text-xs not-italic text-muted-foreground">0{ci + 1}</span>
                  {category.title}
                </h3>
              </Reveal>

              <ul className="border-t border-border lg:col-span-9">
                {category.services.map((service, si) => (
                  <Reveal as="li" key={service.name} delay={si * 70} className="border-b border-border">
                    <div className="group relative isolate grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 py-6 transition-[padding] duration-500 hover:md:px-4 md:grid-cols-[1fr_7rem_8rem] md:py-7">
                      <span
                        className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-card transition-transform duration-500 group-hover:scale-y-100"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-lg font-medium md:text-xl">{service.name}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{service.description}</p>
                      </div>
                      <p className="col-start-1 row-start-2 text-xs uppercase tracking-[0.2em] text-muted-foreground md:col-start-2 md:row-start-1 md:text-right">
                        {service.duration}
                      </p>
                      <p className="row-span-2 font-serif text-2xl text-primary md:row-span-1 md:text-right md:text-3xl">
                        {priceFormatter.format(service.price)}
                        <span className="ml-1 text-base">{barbershop.currency}</span>
                      </p>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
