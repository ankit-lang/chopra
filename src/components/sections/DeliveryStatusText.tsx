'use client'

import { useDeliveryClosed } from '@/hooks/useDeliveryClosed'
import { usePickupClosed } from '@/hooks/usePickupClosed'

/**
 * Shows `normal`, or `closed` while delivery or pickup (see `kind`) is temporarily closed
 * (src/lib/closures.ts).
 */
export default function DeliveryStatusText({
  normal,
  closed,
  kind = 'delivery',
}: {
  normal: string
  closed: string
  kind?: 'delivery' | 'pickup'
}) {
  const deliveryClosed = useDeliveryClosed()
  const pickupClosed = usePickupClosed()
  const isClosed = kind === 'pickup' ? pickupClosed : deliveryClosed
  return <>{isClosed ? closed : normal}</>
}
