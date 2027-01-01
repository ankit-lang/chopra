import Link from 'next/link'
import { Truck, Store, ArrowDown } from 'lucide-react'
import { ORDERING } from '@/lib/ordering'
import { CLOSURES } from '@/lib/closures'
import DeliveryStatusText from '@/components/sections/DeliveryStatusText'
import type { Locale } from '@/lib/useTranslations'

export default function OrderOptionsBar({ locale }: { locale: Locale }) {
  const isNl = locale === 'nl'
  const base = isNl ? '/nl' : ''
  const { delivery, pickup } = ORDERING
  const to = isNl ? 'tot' : 'to'
  const mins = ORDERING.readyInMinutes

  return (
    <section
      aria-label={isNl ? 'Bezorgen en afhalen' : 'Delivery and pickup'}
      className="border-b border-[#06068a]/10 bg-white px-5 py-4 md:px-16 md:py-3"
    >
      <div className="mx-auto flex max-w-md flex-col gap-3 text-sm md:max-w-6xl md:flex-row md:items-center md:justify-center md:gap-6">
        {/* Delivery */}
        <Link
          href={`${base}/indian-food-delivery-den-haag`}
          className="flex items-start gap-3 text-[#1A1A1A] transition-colors hover:text-[#06068a] md:items-center md:gap-2"
        >
          <Truck className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#06068a] md:mt-0" />
          <span className="min-w-0">
            <strong className="block font-semibold text-[#06068a] md:inline">
              <DeliveryStatusText
                normal={isNl ? 'Bezorging beschikbaar' : 'Delivery available'}
                closed={isNl ? 'Bezorging tijdelijk niet mogelijk' : 'Delivery temporarily unavailable'}
              />
            </strong>
            <span aria-hidden="true" className="hidden text-[#1A1A1A]/80 md:inline"> · </span>
            <span className="block text-[13px] leading-snug text-[#1A1A1A]/80 md:inline md:text-sm">
              <DeliveryStatusText
                normal={isNl
                  ? `Wij bezorgen vanaf €${delivery.minimumOrder} met €${delivery.fee} bezorgkosten · ${delivery.from} tot ${delivery.until} · ongeveer ${mins} min`
                  : `We deliver on orders of €${delivery.minimumOrder} or more, with a €${delivery.fee} delivery charge · ${delivery.from} to ${delivery.until} · about ${mins} min`}
                closed={isNl ? CLOSURES.delivery.messageNl : CLOSURES.delivery.messageEn}
              />
            </span>
          </span>
        </Link>

        <span aria-hidden="true" className="h-px w-full bg-[#06068a]/10 md:h-4 md:w-px md:bg-[#06068a]/15" />

        {/* Pickup */}
        <Link
          href={`${base}/indian-takeaway-den-haag`}
          className="flex items-start gap-3 text-[#1A1A1A] transition-colors hover:text-[#06068a] md:items-center md:gap-2"
        >
          <Store className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#06068a] md:mt-0" />
          <span className="min-w-0">
            <strong className="block font-semibold text-[#06068a] md:inline">
              <DeliveryStatusText
                kind="pickup"
                normal={isNl ? 'Gratis afhalen' : 'Free pickup'}
                closed={isNl ? 'Afhalen tijdelijk niet mogelijk' : 'Pickup temporarily unavailable'}
              />
            </strong>
            <span aria-hidden="true" className="hidden text-[#1A1A1A]/80 md:inline"> · </span>
            <span className="block text-[13px] leading-snug text-[#1A1A1A]/80 md:inline md:text-sm">
              <DeliveryStatusText
                kind="pickup"
                normal={`${isNl ? `Klaar in ongeveer ${mins} min` : `Ready in about ${mins} min`} · ${pickup.from} ${to} ${pickup.until} · Leyweg 986`}
                closed={isNl ? CLOSURES.ordering.messageNl : CLOSURES.ordering.messageEn}
              />
            </span>
          </span>
        </Link>

        <span aria-hidden="true" className="hidden h-4 w-px bg-[#06068a]/15 md:block" />

        {/* Jump to menu */}
        <a
          href="#menu-items"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-full btn-gradient px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-white md:w-auto md:py-1.5"
        >
          {isNl ? 'Nu bestellen' : 'Order now'}
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  )
}
