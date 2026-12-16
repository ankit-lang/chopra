// Ordering facts shown to customers (menu page, cart). Keep in sync with openingHours.ts time slots.

export const ORDERING = {
  // Minutes from placing an order until it is ready for pickup or delivered.
  // Shown to customers and used as the minimum lead time for checkout time slots (openingHours.ts).
  readyInMinutes: 45,
  delivery: {
    fee: 5,
    minimumOrder: 70,
    from: '18:00',
    until: '21:00',
    daysEn: 'Tuesday to Sunday',
    daysNl: 'Dinsdag t/m zondag',
  },
  pickup: {
    fee: 0,
    from: '16:30',
    until: '22:00',
    daysEn: 'Tuesday to Sunday',
    daysNl: 'Dinsdag t/m zondag',
    address: 'Leyweg 986, Den Haag',
  },
} as const
