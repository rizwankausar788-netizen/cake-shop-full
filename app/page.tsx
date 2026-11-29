import { Hero } from '@/components/hero'
import { Marquee } from '@/components/marquee'
import { Reviews } from '@/components/reviews'
import { Shop } from '@/components/shop'
import { Story } from '@/components/story'
import { Visit } from '@/components/visit'

export default function Page() {
  return (
    <>
      <Shop
        after={
          <>
            <Story />
            <Reviews />
          </>
        }
      >
        <Hero />
        <Marquee />
      </Shop>
      <Visit />
    </>
  )
}
