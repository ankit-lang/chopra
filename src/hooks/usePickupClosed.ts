'use client'

import { useEffect, useState } from 'react'
import { isPickupClosedToday } from '@/lib/closures'

/**
 * True while pickup is closed (see src/lib/closures.ts).
 * Checked after mount in the browser, because pages are pre-built and the date changes.
 */
export function usePickupClosed(): boolean {
  const [closed, setClosed] = useState(false)

  useEffect(() => {
    const check = () => setClosed(isPickupClosedToday())
    check()
    const timer = setInterval(check, 60_000)
    return () => clearInterval(timer)
  }, [])

  return closed
}
