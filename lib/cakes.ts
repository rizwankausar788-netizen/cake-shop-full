// Change this one symbol if you want a different currency (e.g. '$')
export const CURRENCY = '₹'

export type CakeRow = {
  id: string
  name: string
  description: string
  price: number
  category: string
  image_url: string | null
  is_available: boolean
  sort_order: number
  created_at: string
}
