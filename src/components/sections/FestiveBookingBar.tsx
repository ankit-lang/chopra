import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { HolidayLights } from '@/components/ui/HolidayLights'
import { FESTIVE_BOOKING } from '@/lib/seasonal'
import type { Locale } from '@/lib/useTranslations'

export default function FestiveBookingBar({ locale }: { locale: Locale }) {
  if (!FESTIVE_BOOKING.active) return null
  const isNl = locale === 'nl'
  const base = isNl ? '/nl' : ''
  const f = FESTIVE_BOOKING

  return (
    <section aria-label={isNl ? f.headingNl : f.headingEn} className="bg-white px-4 pb-6 pt-2 md:px-16">
      <div className="mx-auto max-w-5xl">
        <HolidayLights />

        <div className="mt-1 flex flex-col items-center gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-[#06068a] via-[#0000B3] to-[#06068a] px-5 py-4 text-center shadow-lg shadow-[#06068a]/20 md:flex-row md:justify-between md:px-8 md:text-left">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
              <Sparkles className="h-3.5 w-3.5" />
              {isNl ? f.eyebrowNl : f.eyebrowEn}
            </span>
            <h2 className="mt-1 font-vibes text-xl leading-[1.3] text-white md:text-2xl">
              {isNl ? f.headingNl : f.headingEn}
            </h2>
            <p className="mt-1 text-sm text-white/85">{isNl ? f.textNl : f.textEn}</p>
          </div>

          <div className="flex flex-shrink-0 flex-wrap items-center justify-center gap-2.5">
            <Link
              href={`${base}/${f.primarySlug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-[#06068a] transition-colors hover:bg-[#D4AF37] hover:text-white"
            >
              {isNl ? f.primaryCtaNl : f.primaryCtaEn}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={`${base}/${f.secondarySlug}`}
              className="inline-flex items-center rounded-full border border-white/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-white/10"
            >
              {isNl ? f.secondaryCtaNl : f.secondaryCtaEn}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
