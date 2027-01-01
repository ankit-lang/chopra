import { ORDERING } from '@/lib/ordering'
import { CLOSURES, isDeliveryClosedToday, isOnlineOrderingClosedToday, isPickupClosedToday } from '@/lib/closures'

export interface OpeningStatus {
  isClosed: boolean
  reason?: 'monday' | 'before_opening' | 'after_cutoff' | 'closure'
  messageEn: string
  messageNl: string
}

export function getAmsterdamTime(date: Date = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Amsterdam',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  })

  const parts = formatter.formatToParts(date)
  let hours = 0
  let minutes = 0
  let weekday = 'Sun'

  for (const part of parts) {
    if (part.type === 'hour') {
      hours = parseInt(part.value, 10) % 24
    } else if (part.type === 'minute') {
      minutes = parseInt(part.value, 10)
    } else if (part.type === 'weekday') {
      weekday = part.value
    }
  }

  return { hours, minutes, weekday, totalMinutes: hours * 60 + minutes }
}

export function isMondayInAmsterdam(dateInput?: string | Date): boolean {
  try {
    let dateObj: Date
    if (!dateInput) {
      dateObj = new Date()
    } else if (typeof dateInput === 'string') {
      if (!dateInput.trim()) return false
      dateObj = new Date(`${dateInput.trim()}T12:00:00Z`)
    } else {
      dateObj = dateInput
    }

    if (isNaN(dateObj.getTime())) return false

    const { weekday } = getAmsterdamTime(dateObj)
    return weekday === 'Mon'
  } catch (err) {
    console.error('Error checking Monday in Amsterdam:', err)
    return false
  }
}

export function getTodayAmsterdamDate(): string {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Amsterdam',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
    return formatter.format(new Date())
  } catch {
    return new Date().toISOString().split('T')[0]
  }
}

export function checkOpeningStatus(date: Date = new Date()): OpeningStatus {
  // Temporary closure (src/lib/closures.ts): delivery and pickup both closed, so online ordering is closed all day
  if (isOnlineOrderingClosedToday(date)) {
    return {
      isClosed: true,
      reason: 'closure',
      messageEn: CLOSURES.ordering.messageEn,
      messageNl: CLOSURES.ordering.messageNl,
    }
  }

  // --- TEMPORARY BYPASS FOR LOCAL TESTING ---
  if (process.env.NODE_ENV === 'development') {
    return { isClosed: false, messageEn: '', messageNl: '' }
  }
  
  try {
    const { hours, minutes, weekday, totalMinutes } = getAmsterdamTime(date)

    // Monday closure check (restaurant closed on Mondays)
    if (weekday === 'Mon') {
      return {
        isClosed: true,
        reason: 'monday',
        messageEn: 'We are closed on Mondays. We welcome you back tomorrow from 16:30!',
        messageNl: 'Wij zijn op maandag gesloten. U bent morgen vanaf 16:30 weer van harte welkom!',
      }
    }

    const openTimeMinutes = 16 * 60 + 30   // 16:30 (4:30 PM) -> 990 mins
    const cutoffTimeMinutes = 21 * 60 + 30 // 21:30 (9:30 PM) -> 1290 mins

    if (totalMinutes < openTimeMinutes) {
      return {
        isClosed: true,
        reason: 'before_opening',
        messageEn: 'Ordering opens at 16:30 today. Last order cutoff is 21:30.',
        messageNl: 'Bestellen is vandaag mogelijk vanaf 16:30. De laatste besteltijd is 21:30.',
      }
    }

    if (totalMinutes >= cutoffTimeMinutes) {
      return {
        isClosed: true,
        reason: 'after_cutoff',
        messageEn: 'Orders cannot be placed after 9:30 PM (21:30). The last pickup time is 10:00 PM (22:00). We welcome you back tomorrow from 16:30!',
        messageNl: 'Bestellingen kunnen niet meer worden geplaatst na 21:30. De laatste ophaaltijd is 22:00. U bent morgen vanaf 16:30 weer van harte welkom!',
      }
    }

    return {
      isClosed: false,
      messageEn: '',
      messageNl: '',
    }
  } catch (err) {
    console.error('Error checking opening status:', err)
    // Fail-safe default: treat as closed if error occurs
    return {
      isClosed: true,
      reason: 'after_cutoff',
      messageEn: 'Orders cannot be placed right now. Please call us at +31 6 30645930.',
      messageNl: 'Bestellingen kunnen nu niet worden geplaatst. Bel ons op +31 6 30645930.',
    }
  }
}

export const ALL_PICKUP_TIMES = [
  '16:30',
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
  '21:30',
  '22:00',
]

export const ALL_DELIVERY_TIMES = [
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
]

export function getAvailablePickupTimes(date: Date = new Date()): string[] {
  // Temporary pickup closure (src/lib/closures.ts): no pickup slots at all
  if (isPickupClosedToday(date)) {
    return []
  }

  const status = checkOpeningStatus(date)
  if (status.isClosed) {
    return []
  }

  // --- TEMPORARY BYPASS FOR LOCAL TESTING ---
  if (process.env.NODE_ENV === 'development') {
    return ALL_PICKUP_TIMES
  }

  const { totalMinutes } = getAmsterdamTime(date)
  
  // Earliest slot is ORDERING.readyInMinutes (45) after the current order time
  return ALL_PICKUP_TIMES.filter((timeStr) => {
    const [h, m] = timeStr.split(':').map(Number)
    const slotMinutes = h * 60 + m
    return slotMinutes >= totalMinutes + ORDERING.readyInMinutes
  })
}

export function getAvailableDeliveryTimes(date: Date = new Date()): string[] {
  // Temporary delivery closure (src/lib/closures.ts): no delivery slots at all
  if (isDeliveryClosedToday(date)) {
    return []
  }

  const status = checkOpeningStatus(date)
  if (status.isClosed) {
    return []
  }

  // --- TEMPORARY BYPASS FOR LOCAL TESTING ---
  if (process.env.NODE_ENV === 'development') {
    return ALL_DELIVERY_TIMES
  }

  const { totalMinutes } = getAmsterdamTime(date)
  
  // Earliest slot is ORDERING.readyInMinutes (45) after the current order time
  return ALL_DELIVERY_TIMES.filter((timeStr) => {
    const [h, m] = timeStr.split(':').map(Number)
    const slotMinutes = h * 60 + m
    return slotMinutes >= totalMinutes + ORDERING.readyInMinutes
  })
}
