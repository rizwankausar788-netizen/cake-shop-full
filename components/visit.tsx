import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react'
import { Reveal } from './reveal'

export function Visit() {
  return (
    <footer id="visit" className="px-4 pb-4">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-foreground px-6 py-16 text-background md:px-14 md:py-20">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 size-80 animate-float rounded-full bg-primary/40 blur-3xl"
        />
        <div className="relative grid gap-12 md:grid-cols-2">
          <Reveal>
            <h2 className="font-serif text-4xl font-medium tracking-tight text-balance md:text-6xl">
              Let&apos;s bake something together.
            </h2>
            <a
              href="tel:+15551234567"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-medium text-primary-foreground transition-all hover:-translate-y-0.5"
            >
              Start a custom order
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
          <Reveal delay={150}>
            <ul className="flex flex-col gap-6 text-background/80">
              <li className="flex gap-4">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  214 Sugar Lane, Portland, OR
                  <br />
                  Walk-ins welcome
                </span>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  Tue – Sun, 7am – 6pm
                  <br />
                  Closed Mondays
                </span>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <a href="tel:+15551234567" className="hover:text-background">
                  (555) 123-4567
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
        <div className="relative mt-16 flex flex-col justify-between gap-4 border-t border-background/15 pt-8 text-sm text-background/60 md:flex-row">
          <p className="font-serif text-lg text-background">
            Crumb <span className="text-primary">&amp;</span> Bloom
          </p>
          <p>&copy; 2026 Crumb &amp; Bloom Bakery. Made with butter.</p>
        </div>
      </div>
    </footer>
  )
}
