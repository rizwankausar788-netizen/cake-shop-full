import Image from 'next/image'
import { Reveal } from './reveal'

const steps = [
  { n: '01', title: 'Choose your cake', text: 'Pick a signature bake or tell us your dream flavor.' },
  { n: '02', title: 'We bake it fresh', text: 'Mixed, baked and decorated by hand the morning of.' },
  { n: '03', title: 'Pick up or delivery', text: 'Collect in-store or get it delivered across town.' },
]

export function Story() {
  return (
    <section id="story" className="bg-secondary/60 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-2">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem]">
            <Image
              src="/images/baker.png"
              alt="Pastry chef piping buttercream onto a cake in a sunlit kitchen"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover transition-transform duration-[1.5s] ease-out hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 rounded-3xl bg-primary p-6 text-primary-foreground shadow-xl md:-right-8">
            <p className="font-serif text-5xl">12</p>
            <p className="text-sm opacity-80">years of baking</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-widest text-primary">Our Story</p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-balance md:text-5xl">
              From grandma&apos;s recipe box to your table.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Crumb &amp; Bloom started in a tiny kitchen with one oven and a lot of love. Today
              we still bake every cake by hand, using local eggs, cultured butter and fruit from
              farms we know by name.
            </p>
          </Reveal>

          <ol className="mt-10 flex flex-col gap-4">
            {steps.map((s, i) => (
              <li key={s.n}>
                <Reveal delay={i * 120}>
                  <div className="group flex gap-5 rounded-2xl bg-card p-5 transition-all duration-300 hover:translate-x-2 hover:shadow-lg">
                    <span className="font-serif text-2xl text-primary transition-transform duration-300 group-hover:scale-110">
                      {s.n}
                    </span>
                    <div>
                      <h3 className="font-medium">{s.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
