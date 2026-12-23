'use client'

import { useEffect, useState } from 'react'
import MenuPageClient from '@/components/sections/MenuPageClient'
import ChristmasMenu from '@/components/sections/ChristmasMenu'
import { isChristmasMenuActive } from '@/lib/christmas-menu'
import type { Locale } from '@/lib/useTranslations'

/**
 * The menu page is pre-built, so the date check runs in the browser.
 * From 24 to 26 December (Amsterdam time) only the Christmas menu is shown; otherwise the regular menu.
 */
export default function MenuWithChristmas({ locale }: { locale: Locale }) {
  const [christmas, setChristmas] = useState(false)

  useEffect(() => {
    const check = () => setChristmas(isChristmasMenuActive())
    check()
    const timer = setInterval(check, 60_000)
    return () => clearInterval(timer)
  }, [])

  return christmas ? <ChristmasMenu locale={locale} /> : <MenuPageClient />
}
