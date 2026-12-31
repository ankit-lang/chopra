'use client'

import { useDeliveryClosed } from '@/hooks/useDeliveryClosed'

/** Shows `normal`, or `closed` while delivery is temporarily closed (src/lib/closures.ts). */
export default function DeliveryStatusText({ normal, closed }: { normal: string; closed: string }) {
  const isClosed = useDeliveryClosed()
  return <>{isClosed ? closed : normal}</>
}
