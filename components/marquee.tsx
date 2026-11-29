import { Sparkle } from 'lucide-react'

const items = [
  'Birthday Cakes',
  'Wedding Tiers',
  'Cupcakes',
  'Gluten-Free Options',
  'Seasonal Fruit',
  'Same-Day Pickup',
]

export function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="-rotate-1 overflow-hidden bg-foreground py-5 text-background" aria-hidden="true">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8 px-8 font-serif text-2xl md:text-3xl">
            {item}
            <Sparkle className="size-5 fill-current text-primary" />
          </span>
        ))}
      </div>
    </div>
  )
}
