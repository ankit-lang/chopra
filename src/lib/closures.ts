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
  // No delivery ON these dates. Online ordering with pickup stays open.
  delivery: {
    from: '2027-01-01',
    to: '2027-01-04',
    messageEn: 'Delivery is unavailable from 1 to 4 January. Pickup is available as usual.',
    messageNl: 'Van 1 tot en met 4 januari is bezorgen niet mogelijk. Afhalen kan zoals gewoonlijk.',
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
