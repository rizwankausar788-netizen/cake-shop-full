'use client'

import { useState, type ReactNode } from 'react'
import { SiteHeader } from './site-header'
import { CakeMenu } from './cake-menu'

export function Shop({ children, after }: { children: ReactNode; after: ReactNode }) {
  const [bagCount, setBagCount] = useState(0)
  return (
    <>
      <SiteHeader bagCount={bagCount} />
      <main>
        {children}
        <CakeMenu onAdd={() => setBagCount((c) => c + 1)} />
        {after}
      </main>
    </>
  )
}
