// Temporary closures. Dates are inclusive, YYYY-MM-DD, Europe/Amsterdam.
// After the last date everything reopens by itself. To add a new closure, change the dates and messages here.
// Note: bookings made through TheFork are NOT blocked by this. Block the same dates in TheFork Manager.

export const CLOSURES = {
  // No table reservations FOR these dates (website reservation form)
  reservations: {
    from: '2027-01-01',
    to: '2027-01-04',
    messageEn: 'We do not take table reservations from 1 to 4 January. Please choose another date.',
    messageNl: 'Van 1 tot en met 4 januari nemen wij geen tafelreserveringen aan. Kies een andere datum.',
  },
  // No delivery ON these dates
  delivery: {
    from: '2027-01-01',
    to: '2027-01-04',
    messageEn: 'Delivery is unavailable from 1 to 4 January.',
    messageNl: 'Van 1 tot en met 4 januari is bezorgen niet mogelijk.',
  },
  // No pickup ON these dates
  pickup: {
    from: '2027-01-02',
    to: '2027-01-03',
    messageEn: 'Pickup is unavailable on 2 and 3 January.',
    messageNl: 'Op 2 en 3 januari is afhalen niet mogelijk.',
  },
  // Shown when delivery AND pickup are both closed: online ordering is fully closed that day
  ordering: {
    messageEn: 'Online ordering is closed on 2 and 3 January. You can order again from Tuesday 5 January.',
    messageNl: 'Online bestellen is gesloten op 2 en 3 januari. Vanaf dinsdag 5 januari kunt u weer bestellen.',
  },
}

/** YYYY-MM-DD for the given moment in Europe/Amsterdam */
export function amsterdamDateString(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Amsterdam',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

function inRange(dateStr: string, range: { from: string; to: string }): boolean {
  const d = dateStr.trim().slice(0, 10)
  return d >= range.from && d <= range.to
}

/** True when a table reservation for this date (YYYY-MM-DD) is not allowed. */
export function isReservationClosedOn(dateStr: string | undefined | null): boolean {
  if (!dateStr) return false
  return inRange(dateStr, CLOSURES.reservations)
}

/** True when delivery is unavailable today (Amsterdam date). */
export function isDeliveryClosedToday(now: Date = new Date()): boolean {
  return inRange(amsterdamDateString(now), CLOSURES.delivery)
}

/** True when pickup is unavailable today (Amsterdam date). */
export function isPickupClosedToday(now: Date = new Date()): boolean {
  return inRange(amsterdamDateString(now), CLOSURES.pickup)
}

/** True when both delivery and pickup are closed today, so no online order is possible. */
export function isOnlineOrderingClosedToday(now: Date = new Date()): boolean {
  return isDeliveryClosedToday(now) && isPickupClosedToday(now)
}
