'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ShoppingBag, ChevronDown, Truck, Store, Check } from 'lucide-react'
import { useCartStore, type OrderMode } from '@/store/cartStore'
import { ORDERING } from '@/lib/ordering'
import type { Locale } from '@/lib/useTranslations'

function useOptions(locale: Locale) {
  const isNl = locale === 'nl'
  const to = isNl ? 'tot' : 'to'
  return [
    {
      mode: 'delivery' as OrderMode,
      Icon: Truck,
      title: isNl ? 'Bezorgen' : 'Delivery',
      sub: `${ORDERING.delivery.from} ${to} ${ORDERING.delivery.until} · €${ORDERING.delivery.fee}`,
    },
    {
      mode: 'pickup' as OrderMode,
      Icon: Store,
      title: isNl ? 'Afhalen' : 'Pickup',
      sub: `${ORDERING.pickup.from} ${to} ${ORDERING.pickup.until} · ${isNl ? 'Gratis' : 'Free'}`,
    },
  ]
}

/** Desktop header dropdown */
export default function OrderOnlineDropdown({ locale }: { locale: Locale }) {
  const router = useRouter()
  const base = locale === 'nl' ? '/nl' : ''
  const { orderMode, setOrderMode } = useCartStore()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const options = useOptions(locale)

  useEffect(() => {
    if (!open) return
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  function choose(mode: OrderMode) {
    setOrderMode(mode)
    setOpen(false)
    router.push(`${base}/menu`)
  }

  return (
    <div ref={ref} className="relative hidden xl:block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-1.5 bg-white/10 border border-white/20 text-white px-3 py-1.5 rounded-xl text-xs xl:text-sm font-medium hover:bg-white/15 transition-all duration-200 whitespace-nowrap"
      >
        <ShoppingBag className="w-3.5 h-3.5 text-white/70" />
        {locale === 'nl' ? 'Online Bestellen' : 'Order Online'}
        <ChevronDown className={`w-3.5 h-3.5 text-white/70 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-2xl shadow-[#06068a]/20"
        >
          <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1A1A1A]/45">
            {locale === 'nl' ? 'Hoe wilt u bestellen?' : 'How would you like to order?'}
          </p>
          {options.map(({ mode, Icon, title, sub }) => {
            const active = orderMode === mode
            return (
              <button
                key={mode}
                type="button"
                role="menuitem"
                onClick={() => choose(mode)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                  active ? 'bg-[#06068a]/[0.06]' : 'hover:bg-[#F7F8FC]'
                }`}
              >
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#06068a]/10 text-[#06068a]">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[#06068a]">{title}</span>
                  <span className="block text-xs text-[#1A1A1A]/50">{sub}</span>
                </span>
                {active && <Check className="h-4 w-4 flex-shrink-0 text-[#06068a]" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

/** Mobile menu panel version: two buttons side by side */
export function OrderOnlineMobile({ locale, onDone }: { locale: Locale; onDone: () => void }) {
  const router = useRouter()
  const base = locale === 'nl' ? '/nl' : ''
  const { setOrderMode } = useCartStore()
  const options = useOptions(locale)

  function choose(mode: OrderMode) {
    setOrderMode(mode)
    onDone()
    router.push(`${base}/menu`)
  }

  return (
    <div>
      <p className="mb-2 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
        {locale === 'nl' ? 'Online bestellen' : 'Order online'}
      </p>
      <div className="grid grid-cols-2 gap-2">
        {options.map(({ mode, Icon, title }) => (
          <button
            key={mode}
            type="button"
            onClick={() => choose(mode)}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/20 py-3 text-sm font-medium text-white transition-all duration-150 hover:bg-white/[0.08]"
          >
            <Icon className="h-4 w-4 text-white/80" />
            {title}
          </button>
        ))}
      </div>
    </div>
  )
}
