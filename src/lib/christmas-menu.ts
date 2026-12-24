// Christmas menu, shown INSTEAD of the regular menu on the /menu page from 24 to 26 December 2026
// (Europe/Amsterdam time). It switches on and off by itself. Set `enabled: false` to switch it off early.
// Prices are per section, exactly as on the client's Christmas menu PDF.

import { menuItems } from '@/lib/menu-data'
import type { DietaryTag } from '@/types'

export const CHRISTMAS_MENU_CONFIG = {
  enabled: true,
  // Inclusive dates in YYYY-MM-DD, Europe/Amsterdam
  startDate: '2026-12-24',
  endDate: '2026-12-26',
}

// Every cart item from this menu gets this id prefix, so the cart can tell Christmas items apart.
export const CHRISTMAS_ID_PREFIX = 'xmas-'

export type ChristmasOption = {
  id: string
  label: string
  labelNl?: string
  image?: string
  // Name of the cart line (also used in the order email). Defaults to "Dish (Option)".
  cartName?: string
}

export type ChristmasItem = {
  id: string
  festiveName: string
  name: string
  nameNl?: string
  description: string
  descriptionNl: string
  image?: string
  dietary: DietaryTag[]
  isDrink?: boolean
  // Shown as a dropdown; each choice is added to the cart as its own line
  options?: ChristmasOption[]
  // Overrides the section price (used for the 1.5 litre water)
  price?: number
}

export type ChristmasSection = {
  id: string
  title: string
  titleNl: string
  price: number
  noteEn?: string
  noteNl?: string
  items: ChristmasItem[]
}

/** Reuse image, description and dietary tags of a dish that is already on the regular menu. */
function fromMenu(menuId: string, festiveName: string, overrides: Partial<ChristmasItem> = {}): ChristmasItem {
  const dish = menuItems.find((d) => d.id === menuId)
  if (!dish) throw new Error(`christmas-menu: unknown menu item "${menuId}"`)
  return {
    id: menuId,
    festiveName,
    name: dish.name,
    nameNl: dish.nameNl,
    description: dish.description,
    descriptionNl: dish.descriptionNl ?? dish.description,
    image: dish.image,
    dietary: dish.dietary,
    isDrink: dish.isDrink,
    ...overrides,
  }
}

const imageOf = (menuId: string) => menuItems.find((d) => d.id === menuId)?.image

export const CHRISTMAS_SECTIONS: ChristmasSection[] = [
  {
    id: 'xmas-starters',
    title: 'Festive Street Food Starters',
    titleNl: 'Feestelijke Streetfood Voorgerechten',
    price: 11,
    items: [
      fromMenu('samosa', "Santa's Golden Pockets", {
        name: 'Samosa',
        options: [
          { id: 'veg', label: 'Veg', labelNl: 'Vegetarisch' },
          { id: 'chicken', label: 'Chicken', labelNl: 'Kip' },
          { id: 'lamb', label: 'Lamb', labelNl: 'Lam' },
        ],
      }),
      fromMenu('pani-puri', 'Jingle Bells Golgappa'),
      {
        id: 'bhel-puri',
        festiveName: 'Merry Crunchmas',
        name: 'Bhel Puri',
        description: 'Puffed rice tossed with onion, tomato, sev and tangy tamarind and mint chutneys.',
        descriptionNl: 'Gepofte rijst met ui, tomaat, sev en friszure tamarinde- en muntchutney.',
        image: '/images/dishes/bhel-puri.webp',
        dietary: ['veg'],
      },
      fromMenu('dahi-puri', 'Snowflake Delight'),
      {
        id: 'dahi-bhalla',
        festiveName: 'Christmas Cloud Chaat',
        name: 'Dahi Bhalla',
        description: 'Soft lentil dumplings in chilled yogurt with tamarind and mint chutneys and pomegranate.',
        descriptionNl: 'Zachte linzenballetjes in koude yoghurt met tamarinde- en muntchutney en granaatappel.',
        image: '/images/dishes/dahi-bhalla.webp',
        dietary: ['veg'],
      },
    ],
  },
  {
    id: 'xmas-tandoor',
    title: 'From the Royal Tandoor',
    titleNl: 'Uit de Koninklijke Tandoor',
    price: 30.5,
    items: [
      fromMenu('paneer-tikka', "Santa's Smoky Paneer"),
      fromMenu('chicken-tikka', "Rudolph's Tandoori Treat"),
      {
        id: 'special-veg-platter',
        festiveName: 'The Garden Grill',
        name: 'Special Veg Platter',
        nameNl: 'Speciale Vegetarische Schotel',
        description: 'A vegetarian platter of tandoori specialities from the clay oven, served with mint chutney.',
        descriptionNl: 'Een vegetarische schotel met tandoori specialiteiten uit de kleioven, geserveerd met muntchutney.',
        image: '/images/dishes/special-veg-platter.webp',
        dietary: ['veg'],
      },
      fromMenu('chopras-non-veg-platter', "The Emperor's Selection", { name: 'Special Non-Veg Platter' }),
    ],
  },
  {
    id: 'xmas-veg-mains',
    title: 'The Royal Vegetarian Mains',
    titleNl: 'Koninklijke Vegetarische Hoofdgerechten',
    price: 25.5,
    noteEn: 'Rich, aromatic and soul-warming Indian curries, served with rice.',
    noteNl: 'Rijke, aromatische en verwarmende Indiase curry\u2019s, geserveerd met rijst.',
    items: [
      fromMenu('dal-makhani', 'Makhani Maharaja'),
      fromMenu('dal-tadka', 'The Tadka Affair'),
      fromMenu('chana-masala', 'Chana Express'),
      fromMenu('baingan-bharta', 'Baingan-e-Bahaar'),
      fromMenu('paneer-butter-masala', 'Paneer-e-Ishq', { name: 'Paneer Makhani' }),
      fromMenu('karahi-paneer', 'Kadai Ka Kamaal', { name: 'Kadai Paneer' }),
    ],
  },
  {
    id: 'xmas-nonveg-mains',
    title: 'The Royal Non-Vegetarian Mains',
    titleNl: 'Koninklijke Hoofdgerechten met Vlees',
    price: 30.5,
    noteEn: 'Rich, aromatic chicken and lamb curries, served with rice.',
    noteNl: 'Rijke, aromatische kip- en lamscurry\u2019s, geserveerd met rijst.',
    items: [
      fromMenu('butter-chicken', "Santa's Golden Secret"),
      fromMenu('karahi-chicken', 'Ho Ho Hot!', { name: 'Kadai Chicken' }),
      fromMenu('chicken-tikka-masala', 'Merry Masala Madness'),
      fromMenu('mutton-rogan-josh', 'Jingle Josh'),
      fromMenu('mutton-karahi', "Maharaja's Christmas Dhamaka", { name: 'Mutton Kadai' }),
    ],
  },
  {
    id: 'xmas-biryani',
    title: 'The Festive Biryani Affair',
    titleNl: 'Feestelijke Biryani',
    price: 26,
    items: [
      fromMenu('veg-biryani', 'Jingle Veg Bells'),
      fromMenu('chicken-biryani', 'Christmas Masala Magic'),
      fromMenu('lamb-biryani', "Santa's Treasure"),
    ],
  },
  {
    id: 'xmas-breads',
    title: "Santa's Favourite Bread Collection",
    titleNl: 'Het Favoriete Brood van de Kerstman',
    price: 5.5,
    items: [
      fromMenu('garlic-naan', "Santa's Garlic Kiss"),
      fromMenu('butter-naan', 'Merry Butter Bliss'),
      fromMenu('garlic-naan', "Santa's Sweet Surprise", {
        id: 'peshawari-naan',
        name: 'Peshawari Naan',
        description: 'Tandoor-baked naan with a sweet filling, Peshawari style.',
        descriptionNl: 'Naan uit de tandoor met een zoete vulling, op Peshawari wijze.',
      }),
      fromMenu('cheese-naan', 'Cheesy Christmas Joy'),
      fromMenu('butter-roti', 'Winter Butter Delight', { name: 'Tandoori Butter Roti' }),
      fromMenu('aloo-paratha', 'Christmas Potato Pocket'),
    ],
  },
  {
    id: 'xmas-desserts',
    title: 'Desserts - Sweet Christmas Indulgence',
    titleNl: 'Desserts - Zoete Kerstverwennerij',
    price: 10.5,
    items: [
      fromMenu('rasmalai', "Snow Queen's Delight"),
      fromMenu('gulab-jamun', "Santa's Golden Treasures"),
      {
        id: 'gajar-halwa',
        festiveName: "Santa's Carrot Gold",
        name: 'Gajar Halwa',
        description: 'Slow-cooked carrot pudding with milk, sugar and cardamom.',
        descriptionNl: 'Langzaam gegaarde wortelpudding met melk, suiker en kardemom.',
        image: '/images/dishes/gajar-halwa.webp',
        dietary: ['veg'],
      },
      fromMenu('kulfi-mango', 'Frosty Dreams', {
        id: 'kulfi',
        name: 'Kulfi',
        description: 'Traditional Indian ice cream. Choose your flavour.',
        descriptionNl: 'Traditioneel Indiaas ijs. Kies uw smaak.',
        options: [
          { id: 'mango', label: 'Mango', image: imageOf('kulfi-mango') },
          { id: 'malai', label: 'Malai', image: imageOf('kulfi-malai') },
          { id: 'pistachio', label: 'Pistachio', labelNl: 'Pistache', image: imageOf('kulfi-pistachio') },
          { id: 'coconut', label: 'Coconut', labelNl: 'Kokos', image: imageOf('kulfi-coconut') },
        ],
      }),
    ],
  },
  {
    id: 'xmas-indian-drinks',
    title: 'Jingle & Refresh - Indian Drinks',
    titleNl: 'Jingle & Verfris - Indiase Dranken',
    price: 8,
    items: [
      fromMenu('mango-lassi', "Santa's Mango Magic"),
      fromMenu('masala-soda', 'Jingle Fizz'),
      fromMenu('masala-tea', "Santa's Spiced Hug", { name: 'Indian Masala Tea' }),
      fromMenu('thums-up', 'Ho Ho Magic'),
      fromMenu('limca', 'Christmas Citrus Sparkle'),
    ],
  },
  {
    id: 'xmas-other-drinks',
    title: 'Jingle & Sip - Other Drinks',
    titleNl: 'Jingle & Sip - Overige Dranken',
    price: 5,
    items: [
      fromMenu('still-water-250ml', 'Winter Wonderland Waters', {
        id: 'spa-small',
        name: 'Spa Blue / Spa Red',
        description: 'Spa Blue (still) or Spa Red (sparkling) mineral water.',
        descriptionNl: 'Spa Blauw (plat) of Spa Rood (bruisend) mineraalwater.',
        options: [
          { id: 'blue', label: 'Spa Blue (still)', labelNl: 'Spa Blauw (plat)', image: imageOf('still-water-250ml'), cartName: 'Spa Blue (still)' },
          { id: 'red', label: 'Spa Red (sparkling)', labelNl: 'Spa Rood (bruisend)', image: imageOf('sparkling-water-250ml'), cartName: 'Spa Red (sparkling)' },
        ],
      }),
      fromMenu('cola-cola-zero', 'Jingle Bells Bubbles', {
        id: 'soft-drinks',
        name: 'Soft Drinks',
        description: 'Cola, Cola Zero, Fanta, Sprite or Fernandes.',
        descriptionNl: 'Cola, Cola Zero, Fanta, Sprite of Fernandes.',
        options: [
          { id: 'cola', label: 'Cola', image: imageOf('cola-cola-zero'), cartName: 'Cola' },
          { id: 'cola-zero', label: 'Cola Zero', image: imageOf('cola-cola-zero'), cartName: 'Cola Zero' },
          { id: 'fanta', label: 'Fanta', image: imageOf('fanta'), cartName: 'Fanta' },
          { id: 'sprite', label: 'Sprite', image: imageOf('sprite'), cartName: 'Sprite' },
          { id: 'fernandes', label: 'Fernandes', image: imageOf('fernandes'), cartName: 'Fernandes' },
        ],
      }),
      fromMenu('chocolate-milk', "Santa's Chocolate Hug", {
        name: 'Hot Chocolate Milk',
        nameNl: 'Warme Chocolademelk',
        description: 'Chocolate milk, served hot.',
        descriptionNl: 'Chocolademelk, warm geserveerd.',
      }),
      fromMenu('coffee-cappuccino', 'Cozy Christmas Sips', {
        id: 'coffee-tea',
        name: 'Coffee / Tea / Cappuccino',
        description: 'Coffee, tea or cappuccino.',
        descriptionNl: 'Koffie, thee of cappuccino.',
        options: [
          { id: 'coffee', label: 'Coffee', labelNl: 'Koffie', image: imageOf('coffee-cappuccino'), cartName: 'Coffee' },
          { id: 'tea', label: 'Tea', labelNl: 'Thee', image: imageOf('green-tea'), cartName: 'Tea' },
          { id: 'cappuccino', label: 'Cappuccino', image: imageOf('coffee-cappuccino'), cartName: 'Cappuccino' },
        ],
      }),
      fromMenu('still-water-15l', 'Winter Wonderland Waters', {
        id: 'spa-1-5l',
        name: 'Spa Blue / Red 1.5 litre',
        nameNl: 'Spa Blauw / Rood 1,5 liter',
        description: 'A 1.5 litre bottle of Spa Blue (still) or Spa Red (sparkling).',
        descriptionNl: 'Een fles van 1,5 liter Spa Blauw (plat) of Spa Rood (bruisend).',
        image: '/images/dishes/spa-blue-1-5l.webp',
        price: 8.5,
        options: [
          { id: 'blue', label: 'Spa Blue (still)', labelNl: 'Spa Blauw (plat)', image: '/images/dishes/spa-blue-1-5l.webp', cartName: 'Spa Blue 1.5 litre (still)' },
          { id: 'red', label: 'Spa Red (sparkling)', labelNl: 'Spa Rood (bruisend)', image: '/images/dishes/spa-red-1-5l.webp', cartName: 'Spa Red 1.5 litre (sparkling)' },
        ],
      }),
    ],
  },
]

/** YYYY-MM-DD for the given moment in Europe/Amsterdam */
function amsterdamDate(now: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Amsterdam',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

/** True from 00:00 on startDate until 23:59 on endDate, Amsterdam time. */
export function isChristmasMenuActive(now: Date = new Date()): boolean {
  if (!CHRISTMAS_MENU_CONFIG.enabled) return false
  const today = amsterdamDate(now)
  return today >= CHRISTMAS_MENU_CONFIG.startDate && today <= CHRISTMAS_MENU_CONFIG.endDate
}

export function isChristmasCartItem(cartItemId: string): boolean {
  return cartItemId.startsWith(CHRISTMAS_ID_PREFIX)
}
