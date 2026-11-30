import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { banners, type BannerPlacement } from '@/lib/banner-data'
import type { Locale } from '@/lib/useTranslations'

export default function PromoBanner({ placement, locale }: { placement: BannerPlacement; locale: Locale }) {
  const banner = banners.find((b) => b.placement === placement && b.active)
  if (!banner) return null

  const isNl = locale === 'nl'
  const base = isNl ? '/nl' : ''
  const isStrip = banner.variant === 'strip'
  const alt = isNl ? banner.altNl : banner.altEn

  return (
    <section className="bg-white px-4 py-8 md:px-16 md:py-12">
      <div
        className={`relative mx-auto max-w-7xl overflow-hidden rounded-3xl shadow-xl shadow-[#06068a]/10 ${
          isStrip ? 'aspect-[3/2] md:aspect-[1920/400]' : 'aspect-[4/5] md:aspect-[1920/600]'
        }`}
      >
        {/* Mobile image */}
        <Image
          src={banner.mobileImage}
          alt={alt}
          fill
          sizes="100vw"
          className="object-cover md:hidden"
        />
        {/* Desktop image */}
        <Image
          src={banner.desktopImage}
          alt={alt}
          fill
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="hidden object-cover md:block"
        />

        {/* Readability overlay: bottom-up on mobile, left-to-right on desktop */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#06068a]/90 via-[#06068a]/40 to-transparent md:bg-gradient-to-r md:from-[#06068a]/90 md:via-[#06068a]/50" />

        {/* Copy */}
        <div className="absolute inset-0 flex items-end p-6 md:items-center md:p-12">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
              {isNl ? banner.eyebrowNl : banner.eyebrowEn}
            </span>
            <h2
              className={`mt-2 font-vibes leading-[1.2] text-white ${
                isStrip ? 'text-2xl md:text-4xl' : 'text-3xl md:text-5xl'
              }`}
            >
              {isNl ? banner.headingNl : banner.headingEn}
            </h2>
            <p className={`mt-3 font-body leading-relaxed text-white/85 ${isStrip ? 'text-sm md:text-base' : 'text-base md:text-lg'}`}>
              {isNl ? banner.textNl : banner.textEn}
            </p>
            <Link
              href={`${base}/${banner.ctaSlug}`}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-wide text-[#06068a] shadow-lg transition-all duration-200 hover:bg-[#D4AF37] hover:text-white active:scale-[0.98]"
            >
              {isNl ? banner.ctaLabelNl : banner.ctaLabelEn}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
