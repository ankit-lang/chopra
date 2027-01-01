'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { X, ShoppingBag, Trash2, Minus, Plus, Banknote, Clock, Store, Truck, ChevronRight, Info } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import type { Locale } from '@/lib/useTranslations'
import { checkOpeningStatus, getAvailableDeliveryTimes, getAvailablePickupTimes, type OpeningStatus } from '@/lib/openingHours'
import { ORDERING } from '@/lib/ordering'
import { useChristmasCartGuard } from '@/hooks/useChristmasCartGuard'
import { isChristmasMenuActive } from '@/lib/christmas-menu'
import { useDeliveryClosed } from '@/hooks/useDeliveryClosed'
import { usePickupClosed } from '@/hooks/usePickupClosed'
import { CLOSURES } from '@/lib/closures'

function formatPrice(price: number): string {
  return price % 1 === 0 ? `€${price}` : `€${price.toFixed(2)}`
}

export default function CartDrawer({ locale }: { locale: Locale }) {
  const router = useRouter()
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotalPrice, orderMode, setOrderMode } = useCartStore()
  // Temporary delivery closure (src/lib/closures.ts): pickup is always offered then
  const deliveryPaused = useDeliveryClosed()
  const pickupPaused = usePickupClosed()
  const showPickup = orderMode !== 'delivery' || deliveryPaused
  const showDelivery = orderMode !== 'pickup'

  const totalPrice = getTotalPrice()
  const base = locale === 'nl' ? '/nl' : ''
  // 24 to 26 December: only Christmas menu items can be ordered
  const removedByChristmasGuard = useChristmasCartGuard()
  const [openingStatus, setOpeningStatus] = useState<OpeningStatus>(() => checkOpeningStatus())

  useEffect(() => {
    function updateStatus() {
      setOpeningStatus(checkOpeningStatus())
    }
    updateStatus()
    const timer = setInterval(updateStatus, 30000)
    return () => clearInterval(timer)
  }, [])

  // Delivery runs in a shorter window than pickup, so it can be closed while pickup is still open
  const deliveryClosed = deliveryPaused || openingStatus.isClosed || getAvailableDeliveryTimes().length === 0
  // With the 45-minute lead time, late orders can have no pickup slot left before the 22:00 last pickup
  const pickupClosed = pickupPaused || openingStatus.isClosed || getAvailablePickupTimes().length === 0
  const readyIn = ORDERING.readyInMinutes

  function handleCheckout(type: 'pickup' | 'delivery') {
    if (openingStatus.isClosed) return
    if (type === 'delivery' && deliveryClosed) return
    if (type === 'pickup' && pickupClosed) return
    setOrderMode(type)
    closeCart()
    router.push(`${base}/checkout?type=${type}`)
  }

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[10000] bg-black/50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-full md:w-[420px] z-[10000] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="bg-[#06068a]">
          <div className="px-6 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-5 h-5 text-white" />
              <span className="font-vibes text-xl text-white">
                {locale === 'nl' ? 'Uw Bestelling' : 'Your Order'}
              </span>
            </div>
            <button
              onClick={closeCart}
              aria-label="Close cart"
              className="text-white hover:text-white transition-colors p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="px-6 py-2 bg-[#06068a] border-t border-white/10">
            <p className="text-white/80 text-xs">
              {locale === 'nl' ? 'Afhalen of bezorgen vanuit Leyweg 986, Den Haag' : 'Pickup or delivery from Leyweg 986, Den Haag'}
            </p>
          </div>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {removedByChristmasGuard > 0 && (
            <p className="rounded-xl border border-[#D4AF37]/40 bg-[#FFFAF5] px-4 py-3 text-xs text-[#1A1A1A]/80">
              {isChristmasMenuActive()
                ? (locale === 'nl'
                  ? 'Van 24 tot en met 26 december kunt u alleen bestellen van ons kerstmenu. Eerdere gerechten zijn uit uw winkelmand verwijderd.'
                  : 'From 24 to 26 December you can only order from our Christmas menu. Earlier items were removed from your cart.')
                : (locale === 'nl'
                  ? 'Het kerstmenu is niet meer beschikbaar. Kerstgerechten zijn uit uw winkelmand verwijderd.'
                  : 'The Christmas menu is no longer available. Christmas items were removed from your cart.')}
            </p>
          )}
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-16">
              <ShoppingBag className="w-16 h-16 text-[#1A1A1A]/20" />
              <p className="font-vibes text-lg text-[#1A1A1A]/50 mt-4">
                {locale === 'nl' ? 'Uw winkelmand is leeg' : 'Your cart is empty'}
              </p>
              <p className="text-[#1A1A1A]/40 text-sm mt-2 text-center max-w-[200px]">
                {locale === 'nl'
                  ? 'Bekijk ons menu en voeg uw favoriete gerechten toe'
                  : 'Browse our menu and add your favourite dishes'}
              </p>
              <button
                onClick={() => {
                  closeCart()
                  router.push(`${base}/menu`)
                }}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border-2 border-white btn-gradient px-6 py-3 text-white text-sm font-medium uppercase tracking-wide transition-all duration-200 ease-out hover:btn-gradient hover:text-white active:scale-[0.98] min-h-[48px]"
              >
                {locale === 'nl' ? 'Bekijk Menu' : 'View Menu'}
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm"
              >
                {/* Image */}
                <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-[#F7F8FC]">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={80}
                      height={80}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#06068a] font-vibes text-xl text-white">
                      {item.name.charAt(0)}
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                  {/* Top row: name + remove */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="line-clamp-2 font-vibes text-base leading-snug text-[#1A1A1A]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs capitalize text-[#1A1A1A]/45">
                        {item.category} · {formatPrice(item.price)} {locale === 'nl' ? 'per stuk' : 'each'}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      title={locale === 'nl' ? 'Verwijderen' : 'Remove'}
                      className="-mr-1 -mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-[#1A1A1A]/35 transition-colors hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Bottom row: stepper + line total */}
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-gray-200 bg-[#F7F8FC]">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#1A1A1A]/70 transition-colors hover:bg-white hover:text-[#06068a]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-7 text-center text-sm font-semibold tabular-nums text-[#1A1A1A]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#1A1A1A]/70 transition-colors hover:bg-white hover:text-[#06068a]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-base font-semibold tabular-nums text-[#06068a]">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-100 px-6 py-5 space-y-4 bg-white">
            {/* Summary */}
            <div className="flex items-end justify-between">
              <div>
                <p className="font-vibes text-xl text-[#1A1A1A] leading-none">
                  {locale === 'nl' ? 'Subtotaal' : 'Subtotal'}
                </p>
                <p className="mt-1.5 text-xs text-[#1A1A1A]/45">
                  {locale === 'nl' ? 'Eventuele bezorgkosten worden bij het afrekenen berekend' : 'Delivery fee, if any, is added at checkout'}
                </p>
              </div>
              <p className="font-vibes text-2xl font-bold leading-none tabular-nums text-[#06068a]">
                {formatPrice(totalPrice)}
              </p>
            </div>

            {/* Order info */}
            <ul className="space-y-2 rounded-xl bg-[#F7F8FC] px-4 py-3 text-xs text-[#1A1A1A]/65">
              <li className="flex items-start gap-2.5">
                <Banknote className="mt-px h-4 w-4 flex-shrink-0 text-[#06068a]" />
                <span>{locale === 'nl' ? 'Betalen bij afhalen of bij bezorging.' : 'Pay when you collect or when your order is delivered.'}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Info className="mt-px h-4 w-4 flex-shrink-0 text-amber-600" />
                <span>
                  {locale === 'nl'
                    ? 'Veganistisch of glutenvrij nodig? Vermeld het in de bestelnotities. Gerechten worden niet standaard zo bereid.'
                    : 'Need vegan or gluten-free? Add it in the order notes. Dishes are not prepared this way by default.'}
                </span>
              </li>
            </ul>

            {/* Ordering Closed Banner */}
            {openingStatus.isClosed && (
              <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 text-amber-900 text-xs flex items-start gap-2">
                <Clock className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <p>{locale === 'nl' ? openingStatus.messageNl : openingStatus.messageEn}</p>
              </div>
            )}

            {/* Checkout buttons: pickup or delivery */}
            {openingStatus.isClosed ? (
              <button
                disabled
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-white btn-gradient px-6 py-3 text-white font-medium uppercase tracking-wide min-h-[48px] opacity-60 cursor-not-allowed"
              >
                {locale === 'nl' ? 'BESTELLEN GESLOTEN' : 'ORDERING CLOSED'}
              </button>
            ) : (
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#1A1A1A]/50">
                  {orderMode
                    ? (locale === 'nl' ? 'Uw bestelling' : 'Your order')
                    : (locale === 'nl' ? 'Hoe wilt u bestellen?' : 'How would you like your order?')}
                </p>

                {/* Pickup */}
                {showPickup && (
                <button
                  onClick={() => handleCheckout('pickup')}
                  disabled={pickupClosed}
                  className="group w-full flex items-center gap-4 rounded-2xl btn-gradient px-5 py-4 text-left text-white shadow-lg shadow-[#06068a]/20 transition-all duration-200 ease-out hover:shadow-xl hover:shadow-[#06068a]/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/15">
                    <Store className="h-5 w-5" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-semibold text-base leading-tight">
                      {locale === 'nl' ? 'Afhalen' : 'Pickup'}
                    </span>
                    <span className="block text-xs text-white/75 mt-1">
                      {pickupPaused
                        ? (locale === 'nl' ? CLOSURES.pickup.messageNl : CLOSURES.pickup.messageEn)
                        : pickupClosed
                        ? (locale === 'nl' ? 'Vandaag niet meer beschikbaar · laatste ophaaltijd 22:00' : 'No longer available today · last pickup 22:00')
                        : (locale === 'nl' ? 'Leyweg 986, Den Haag · Gratis' : 'Leyweg 986, Den Haag · Free')}
                    </span>
                    {!pickupClosed && (
                      <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-white">
                        <Clock className="h-3.5 w-3.5" />
                        {locale === 'nl' ? `Klaar in ongeveer ${readyIn} minuten` : `Ready in about ${readyIn} minutes`}
                      </span>
                    )}
                  </span>
                  <ChevronRight className="h-5 w-5 flex-shrink-0 text-white/80 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                )}

                {/* Delivery */}
                {showDelivery && (
                <button
                  onClick={() => handleCheckout('delivery')}
                  disabled={deliveryClosed}
                  className={`group w-full flex items-center gap-4 rounded-2xl px-5 py-4 text-left transition-all duration-200 ease-out active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${
                    orderMode === 'delivery'
                      ? 'btn-gradient text-white shadow-lg shadow-[#06068a]/20 hover:shadow-xl hover:shadow-[#06068a]/30'
                      : 'border-2 border-[#06068a]/20 bg-white text-[#06068a] hover:border-[#06068a] hover:bg-[#06068a]/5 disabled:hover:border-[#06068a]/20 disabled:hover:bg-white'
                  }`}
                >
                  <span className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full ${orderMode === 'delivery' ? 'bg-white/15' : 'bg-[#06068a]/10'}`}>
                    <Truck className="h-5 w-5" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-semibold text-base leading-tight">
                      {locale === 'nl' ? 'Bezorgen' : 'Delivery'}
                    </span>
                    <span className={`block text-xs mt-1 ${orderMode === 'delivery' ? 'text-white/75' : 'text-[#1A1A1A]/55'}`}>
                      {deliveryPaused
                        ? (locale === 'nl' ? CLOSURES.delivery.messageNl : CLOSURES.delivery.messageEn)
                        : deliveryClosed
                        ? (locale === 'nl' ? 'Vandaag niet meer beschikbaar · 18:00 tot 21:00' : 'No longer available today · 18:00 to 21:00')
                        : (locale === 'nl' ? '18:00 tot 21:00 · €5 · min. bestelling €70' : '18:00 to 21:00 · €5 · min. order €70')}
                    </span>
                    {!deliveryClosed && (
                      <span className={`mt-1 flex items-center gap-1 text-xs font-semibold ${orderMode === 'delivery' ? 'text-white' : 'text-[#06068a]'}`}>
                        <Clock className="h-3.5 w-3.5" />
                        {locale === 'nl' ? `Bezorgd in ongeveer ${readyIn} minuten` : `Delivered in about ${readyIn} minutes`}
                      </span>
                    )}
                  </span>
                  <ChevronRight className={`h-5 w-5 flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1 ${orderMode === 'delivery' ? 'text-white/80' : 'text-[#06068a]/60'}`} />
                </button>
                )}

                {/* Switch order type */}
                {orderMode && (
                  <p className="text-center text-xs text-[#1A1A1A]/50">
                    {orderMode === 'delivery'
                      ? (locale === 'nl' ? 'Liever zelf ophalen? ' : 'Prefer to collect it yourself? ')
                      : (locale === 'nl' ? 'Liever laten bezorgen? ' : 'Prefer delivery instead? ')}
                    <button
                      type="button"
                      onClick={() => setOrderMode(orderMode === 'delivery' ? 'pickup' : 'delivery')}
                      className="font-semibold text-[#06068a] underline-offset-4 hover:underline"
                    >
                      {orderMode === 'delivery'
                        ? (locale === 'nl' ? 'Kies afhalen' : 'Switch to pickup')
                        : (locale === 'nl' ? 'Kies bezorgen' : 'Switch to delivery')}
                    </button>
                  </p>
                )}
              </div>
            )}

            {/* Continue browsing */}
            <button
              onClick={closeCart}
              className="w-full py-2 text-sm font-medium text-[#1A1A1A]/55 underline-offset-4 transition-colors hover:text-[#06068a] hover:underline"
            >
              {locale === 'nl' ? 'Verder Winkelen' : 'Continue Browsing'}
            </button>
          </div>
        )}
      </div>
    </>
  )
}
