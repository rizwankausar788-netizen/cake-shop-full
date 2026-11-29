import Image from 'next/image'
import { ArrowRight, Star } from 'lucide-react'
import { Reveal } from './reveal'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 size-[36rem] rounded-full bg-secondary blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -left-32 bottom-0 size-80 rounded-full bg-accent/60 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <div>
          <Reveal>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              <span className="size-1.5 animate-pulse rounded-full bg-primary" />
              Baked fresh every morning
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-serif text-5xl leading-[1.05] font-medium tracking-tight text-balance md:text-7xl">
              Cakes that make <em className="text-primary">every moment</em> sweeter.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              Small-batch layer cakes, cupcakes and celebration bakes, made by hand with real
              butter, seasonal fruit and a little bit of magic.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30"
              >
                Order a cake
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#story"
                className="rounded-full px-6 py-3.5 font-medium transition-colors hover:bg-secondary"
              >
                Our story
              </a>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <div className="mt-12 flex items-center gap-4">
              <div className="flex text-primary" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">4.9</strong> from 2,400+ happy customers
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-lg">
            <svg
              viewBox="0 0 200 200"
              aria-hidden="true"
              className="absolute inset-0 size-full animate-spin-slow text-primary/70"
            >
              <defs>
                <path id="circle" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
              </defs>
              <text className="fill-current font-sans text-[9px] uppercase tracking-[0.35em]">
                <textPath href="#circle">
                  Handmade · Small batch · Real butter · Since 2014 ·
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-[12%] overflow-hidden rounded-full bg-secondary">
              <Image
                src="/images/hero-cake.png"
                alt="Three-tier pink buttercream cake topped with raspberries and edible flowers"
                fill
                priority
                sizes="(min-width: 768px) 40vw, 80vw"
                className="animate-float object-cover"
              />
            </div>
            <div className="absolute -left-2 bottom-10 animate-float rounded-2xl bg-card px-4 py-3 shadow-xl [animation-delay:-2s] md:-left-8">
              <p className="text-xs text-muted-foreground">Today&apos;s special</p>
              <p className="font-serif text-lg">Raspberry Rose</p>
            </div>
            <div className="absolute -right-2 top-12 animate-float rounded-2xl bg-foreground px-4 py-3 text-background shadow-xl [animation-delay:-4s]">
              <p className="font-serif text-2xl">48h</p>
              <p className="text-xs opacity-70">custom orders</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
