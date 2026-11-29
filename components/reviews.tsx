'use client'

import { useEffect, useState } from 'react'
import { Quote } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

const reviews = [
  {
    quote:
      'The Midnight Ganache was the star of my birthday. Everyone asked where it came from — moist, rich and not too sweet.',
    name: 'Priya S.',
    role: 'Birthday order',
  },
  {
    quote:
      'They designed our wedding cake from a single Pinterest photo and it was even more beautiful in person. Pure magic.',
    name: 'Daniel & Mia',
    role: 'Wedding tiers',
  },
  {
    quote:
      'Our Friday office treat. The vanilla bean cupcakes disappear in about four minutes flat, every single week.',
    name: 'Jordan L.',
    role: 'Weekly regular',
  },
]

export function Reviews() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setIndex((i) => (i + 1) % reviews.length), 5000)
    return () => clearInterval(t)
  }, [paused])

  return (
    <section
      id="reviews"
      className="mx-auto max-w-4xl px-6 py-24 text-center md:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Reveal>
        <Quote className="mx-auto size-10 text-primary" aria-hidden="true" />
        <h2 className="sr-only">Customer reviews</h2>
        <div className="relative mt-8 grid" aria-live="polite">
          {reviews.map((r, i) => (
            <figure
              key={r.name}
              className={cn(
                'col-start-1 row-start-1 transition-all duration-700 ease-out',
                i === index ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0',
              )}
              aria-hidden={i !== index}
            >
              <blockquote className="font-serif text-2xl leading-snug text-balance md:text-4xl">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8">
                <p className="font-medium">{r.name}</p>
                <p className="text-sm text-muted-foreground">{r.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 flex justify-center gap-2">
          {reviews.map((r, i) => (
            <button
              key={r.name}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show review ${i + 1}`}
              aria-current={i === index}
              className={cn(
                'h-2 rounded-full transition-all duration-500',
                i === index ? 'w-8 bg-primary' : 'w-2 bg-border hover:bg-muted-foreground',
              )}
            />
          ))}
        </div>
      </Reveal>
    </section>
  )
}
