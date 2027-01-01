'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useRouter } from 'next/navigation'
import { ShoppingBag, ChevronDown, Truck, Store, Check, Clock } from 'lucide-react'
import { useCartStore, type OrderMode } from '@/store/cartStore'
import { ORDERING } from '@/lib/ordering'
import { CLOSURES } from '@/lib/closures'
import { useDeliveryClosed } from '@/hooks/useDeliveryClosed'
import { usePickupClosed } from '@/hooks/usePickupClosed'
import type { Locale } from '@/lib/useTranslations'

function useOptions(locale: Locale) {
  const isNl = locale === 'nl'
  const to = isNl ? 'tot' : 'to'
  // Temporary delivery closure (src/lib/closures.ts): delivery is shown but cannot be chosen
  const deliveryClosed = useDeliveryClosed()
  const pickupClosed = usePickupClosed()
  return [
    {
      mode: 'delivery' as OrderMode,
      Icon: Truck,
      title: isNl ? 'Bezorgen' : 'Delivery',
      sub: deliveryClosed
        ? (isNl ? CLOSURES.delivery.messageNl : CLOSURES.delivery.messageEn)
        : `${ORDERING.delivery.from} ${to} ${ORDERING.delivery.until} · €${ORDERING.delivery.fee}`,
      note: deliveryClosed ? '' : isNl ? `Minimale bestelling €${ORDERING.delivery.minimumOrder}` : `Minimum order €${ORDERING.delivery.minimumOrder}`,
      eta: deliveryClosed ? '' : isNl ? `Bezorgd in ongeveer ${ORDERING.readyInMinutes} min` : `Delivered in about ${ORDERING.readyInMinutes} min`,
      disabled: deliveryClosed,
    },
    {
      mode: 'pickup' as OrderMode,
      Icon: Store,
      title: isNl ? 'Afhalen' : 'Pickup',
      sub: pickupClosed
        ? (isNl ? CLOSURES.pickup.messageNl : CLOSURES.pickup.messageEn)
        : `${ORDERING.pickup.from} ${to} ${ORDERING.pickup.until} · ${isNl ? 'Gratis' : 'Free'}`,
      note: '',
      eta: pickupClosed ? '' : isNl ? `Klaar in ongeveer ${ORDERING.readyInMinutes} min` : `Ready in about ${ORDERING.readyInMinutes} min`,
      disabled: pickupClosed,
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
  const menuRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState<{ top: number; right: number } | null>(null)
  const options = useOptions(locale)

  // The header uses btn-gradient (hover:opacity-90), which would make an in-header menu see-through.
  // The menu is therefore portaled to <body> and positioned under the button.
  useEffect(() => {
    if (!open) return
    function place() {
      const r = ref.current?.getBoundingClientRect()
      if (r) setPos({ top: r.bottom + 8, right: window.innerWidth - r.right })
    }
    place()
    window.addEventListener('resize', place)
    window.addEventListener('scroll', place, { passive: true })
    return () => {
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', place)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    function onClick(e: MouseEvent) {
      const t = e.target as Node
      if (!ref.current?.contains(t) && !menuRef.current?.contains(t)) setOpen(false)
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

      {open && pos && createPortal(
        <div
          ref={menuRef}
          role="menu"
          style={{ top: pos.top, right: pos.right }}
          className="fixed z-[10001] w-72 overflow-hidden rounded-2xl border border-gray-200 bg-white p-2 shadow-2xl shadow-[#06068a]/25"
        >
          <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1A1A1A]/75">
            {locale === 'nl' ? 'Hoe wilt u bestellen?' : 'How would you like to order?'}
          </p>
          {options.map(({ mode, Icon, title, sub, note, eta, disabled }) => {
            const active = orderMode === mode && !disabled
            return (
              <button
                key={mode}
                type="button"
                role="menuitem"
                disabled={disabled}
                aria-disabled={disabled}
                onClick={() => choose(mode)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                  active ? 'bg-[#06068a]/[0.06]' : 'hover:bg-[#F7F8FC] disabled:hover:bg-transparent'
                }`}
              >
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#06068a]/10 text-[#06068a]">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[#06068a]">{title}</span>
                  <span className="block text-xs font-medium text-[#1A1A1A]/80">{sub}</span>
                  {eta && (
                    <span className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-[#06068a]">
                      <Clock className="h-3 w-3" />
                      {eta}
                    </span>
                  )}
                  {note && <span className="mt-0.5 block text-xs font-semibold text-[#06068a]">{note}</span>}
                </span>
                {active && <Check className="h-4 w-4 flex-shrink-0 text-[#06068a]" />}
              </button>
            )
          })}
        </div>,
        document.body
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
        {options.map(({ mode, Icon, title, disabled }) => (
          <button
            key={mode}
            type="button"
            disabled={disabled}
            onClick={() => choose(mode)}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/20 py-3 text-sm font-medium text-white transition-all duration-150 hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
          >
            <Icon className="h-4 w-4 text-white/80" />
            {title}
          </button>
        ))}
      </div>
      {options.some((o) => o.disabled) && (
        <p className="mt-2 text-center text-xs text-white/70">
          {options.every((o) => o.disabled)
            ? (locale === 'nl' ? CLOSURES.ordering.messageNl : CLOSURES.ordering.messageEn)
            : options.find((o) => o.disabled)?.sub}
        </p>
      )}
    </div>
  )
}
