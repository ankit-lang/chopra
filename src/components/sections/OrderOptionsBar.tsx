import Link from 'next/link'
import { Truck, Store, ArrowDown } from 'lucide-react'
import { ORDERING } from '@/lib/ordering'
import type { Locale } from '@/lib/useTranslations'

export default function OrderOptionsBar({ locale }: { locale: Locale }) {
  const isNl = locale === 'nl'
  const base = isNl ? '/nl' : ''
  const { delivery, pickup } = ORDERING
  const to = isNl ? 'tot' : 'to'

  return (
    <section
      aria-label={isNl ? 'Bezorgen en afhalen' : 'Delivery and pickup'}
      className="border-b border-[#06068a]/10 bg-white px-4 py-3 md:px-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 text-sm md:flex-row md:justify-center md:gap-6">
        {/* Delivery */}
        <Link
          href={`${base}/indian-food-delivery-den-haag`}
          className="inline-flex items-center gap-2 text-[#1A1A1A]/70 transition-colors hover:text-[#06068a]"
        >
          <span className="relative flex h-1.5 w-1.5 flex-shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          <Truck className="h-4 w-4 flex-shrink-0 text-[#06068a]" />
          <span>
            <strong className="font-semibold text-[#06068a]">{isNl ? 'Bezorging beschikbaar' : 'Delivery available'}</strong>
            <span className="text-[#1A1A1A]/50"> · {delivery.from} {to} {delivery.until} · €{delivery.fee}</span>
          </span>
        </Link>

        <span aria-hidden="true" className="hidden h-4 w-px bg-[#06068a]/15 md:block" />

        {/* Pickup */}
        <Link
          href={`${base}/indian-takeaway-den-haag`}
          className="inline-flex items-center gap-2 text-[#1A1A1A]/70 transition-colors hover:text-[#06068a]"
        >
          <Store className="h-4 w-4 flex-shrink-0 text-[#06068a]" />
          <span>
            <strong className="font-semibold text-[#06068a]">{isNl ? 'Gratis afhalen' : 'Free pickup'}</strong>
            <span className="text-[#1A1A1A]/50"> · {pickup.from} {to} {pickup.until} · Leyweg 986</span>
          </span>
        </Link>

        <span aria-hidden="true" className="hidden h-4 w-px bg-[#06068a]/15 md:block" />

        {/* Jump to menu */}
        <a
          href="#menu-items"
          className="inline-flex items-center gap-1.5 rounded-full btn-gradient px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white"
        >
          {isNl ? 'Nu bestellen' : 'Order now'}
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  )
}
