'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Check, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { supabase } from '@/lib/supabase'
import { CURRENCY, type CakeRow } from '@/lib/cakes'
import { Reveal } from './reveal'

export function CakeMenu({ onAdd }: { onAdd: () => void }) {
  const [cakes, setCakes] = useState<CakeRow[]>([])
  const [loaded, setLoaded] = useState(false)
  const [active, setActive] = useState('All')
  const [added, setAdded] = useState<string | null>(null)

  useEffect(() => {
    supabase
      .from('cakes')
      .select('*')
      .eq('is_available', true)
      .order('sort_order')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setCakes((data as CakeRow[]) ?? [])
        setLoaded(true)
      })
  }, [])

  const categories = ['All', ...Array.from(new Set(cakes.map((c) => c.category).filter(Boolean)))]

  const handleAdd = (id: string) => {
    onAdd()
    setAdded(id)
    setTimeout(() => setAdded((cur) => (cur === id ? null : cur)), 1200)
  }

  return (
    <section id="menu" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-primary">The Menu</p>
          <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-balance md:text-5xl">
            Signature bakes
          </h2>
        </Reveal>
        {categories.length > 2 && (
          <Reveal delay={100}>
            <div role="group" aria-label="Filter cakes" className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActive(c)}
                  aria-pressed={active === c}
                  className={cn(
                    'rounded-full px-5 py-2 text-sm font-medium transition-all duration-300',
                    active === c
                      ? 'bg-foreground text-background'
                      : 'bg-muted text-muted-foreground hover:bg-secondary hover:text-foreground',
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>
        )}
      </div>

      {loaded && cakes.length === 0 && (
        <p className="mt-14 text-muted-foreground">Our menu is being updated. Please check back soon.</p>
      )}

      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cakes.map((cake, i) => {
          const visible = active === 'All' || cake.category === active
          const isAdded = added === cake.id
          return (
            <li
              key={cake.id}
              className={cn(
                'transition-all duration-500 ease-out',
                visible ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-25 blur-[2px]',
              )}
              aria-hidden={!visible}
            >
              <Reveal delay={i * 100} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card p-3 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10">
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
                    {cake.image_url && (
                      <Image
                        src={cake.image_url}
                        alt={cake.name}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-2"
                      />
                    )}
                    {cake.category && (
                      <span className="absolute left-3 top-3 rounded-full bg-card/90 px-3 py-1 text-xs font-medium backdrop-blur">
                        {cake.category}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 items-end justify-between gap-3 px-2 pt-4 pb-2">
                    <div>
                      <h3 className="font-serif text-xl">{cake.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{cake.description}</p>
                      <p className="mt-3 font-medium">
                        {CURRENCY}
                        {Number(cake.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAdd(cake.id)}
                      disabled={!visible}
                      aria-label={`Add ${cake.name} to bag`}
                      className={cn(
                        'flex size-11 shrink-0 items-center justify-center rounded-full transition-all duration-300 active:scale-90',
                        isAdded
                          ? 'rotate-[360deg] bg-foreground text-background'
                          : 'bg-primary text-primary-foreground hover:rotate-90',
                      )}
                    >
                      {isAdded ? <Check className="size-5" /> : <Plus className="size-5" />}
                    </button>
                  </div>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
