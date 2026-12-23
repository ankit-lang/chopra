'use client'

import { useEffect, useState } from 'react'
import { useCartStore } from '@/store/cartStore'
import { isChristmasCartItem, isChristmasMenuActive } from '@/lib/christmas-menu'

/**
 * From 24 to 26 December only Christmas menu items may be ordered, at Christmas prices.
 * Removes regular items saved in the cart during those days, and Christmas items afterwards.
 * Returns how many items were removed, so the cart can explain it.
 */
export function useChristmasCartGuard(): number {
  const items = useCartStore((s) => s.items)
  const removeItem = useCartStore((s) => s.removeItem)
  const [removed, setRemoved] = useState(0)

  useEffect(() => {
    const active = isChristmasMenuActive()
    const stale = items.filter((i) => (active ? !isChristmasCartItem(i.id) : isChristmasCartItem(i.id)))
    if (stale.length === 0) return
    stale.forEach((i) => removeItem(i.id))
    setRemoved((n) => n + stale.length)
  }, [items, removeItem])

  return removed
}
