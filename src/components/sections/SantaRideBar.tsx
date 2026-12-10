import Image from 'next/image'
import Link from 'next/link'
import { Sparkles } from 'lucide-react'
import { FESTIVE_BOOKING } from '@/lib/seasonal'
import type { Locale } from '@/lib/useTranslations'

/** Santa in his sleigh, drawn facing right. Flip with scale-x-[-1] to face left. */
function SantaSleigh({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 162 72" className={className} aria-hidden="true" focusable="false">
      {/* Reins */}
      <path d="M73,33 Q96,44 120,36" fill="none" stroke="#8B5A2B" strokeWidth="1.3" />

      {/* Reindeer */}
      <g stroke="#6B4423" strokeLinecap="round">
        <line x1="122" y1="43" x2="116" y2="56" strokeWidth="3" />
        <line x1="127" y1="44" x2="129" y2="58" strokeWidth="3" />
        <line x1="139" y1="43" x2="134" y2="57" strokeWidth="3" />
        <line x1="143" y1="42" x2="151" y2="54" strokeWidth="3" />
        <path d="M142,35 L150,22" strokeWidth="6" />
        <path d="M150,16 L147,7 M148,11 L143,8 M154,16 L156,7 M155,11 L160,8" strokeWidth="1.6" fill="none" />
      </g>
      <ellipse cx="132" cy="37" rx="16" ry="8" fill="#8B5A2B" />
      <ellipse cx="153" cy="20" rx="6.5" ry="4.2" fill="#8B5A2B" />
      <circle cx="159.5" cy="21" r="1.8" fill="#3B2414" />
      <circle cx="154" cy="18.5" r="0.9" fill="#1A1A1A" />
      <circle cx="116" cy="34" r="2.2" fill="#F5E6D3" />

      {/* Santa */}
      <path d="M58,29 L72,33" stroke="#C8102E" strokeWidth="5" strokeLinecap="round" />
      <circle cx="73.5" cy="33.5" r="3" fill="#14532D" />
      <ellipse cx="52" cy="33" rx="13" ry="12" fill="#D62839" />
      <rect x="40" y="35" width="24" height="4" fill="#1A1A1A" />
      <rect x="49" y="34.5" width="5" height="5" rx="1" fill="none" stroke="#D4AF37" strokeWidth="1.3" />
      <circle cx="56" cy="16" r="7" fill="#F4C7A1" />
      <path d="M48.5,16 Q56,34 63.5,16 Q56,22 48.5,16 Z" fill="#FFFFFF" />
      <circle cx="59" cy="14.5" r="0.9" fill="#1A1A1A" />
      <path d="M49,12 L63,12 Q60,1 48,3 Q43.5,4.5 41.5,9 Z" fill="#D62839" />
      <circle cx="41.5" cy="9" r="2.6" fill="#FFFFFF" />
      <rect x="47.5" y="10" width="17" height="4" rx="2" fill="#FFFFFF" />

      {/* Sleigh */}
      <path
        d="M12,34 Q12,26 20,28 L28,40 L78,40 Q86,40 86,48 Q86,58 74,58 L22,58 Q12,58 12,48 Z"
        fill="#C8102E"
        stroke="#D4AF37"
        strokeWidth="1.6"
      />
      <path d="M20,48 L78,48" stroke="#D4AF37" strokeWidth="1" strokeDasharray="2 3" />
      <g stroke="#D4AF37" strokeLinecap="round" fill="none">
        <path d="M26,58 L26,65 M70,58 L70,65" strokeWidth="2" />
        <path d="M6,65 L84,65 Q94,65 94,57" strokeWidth="3" />
      </g>
    </svg>
  )
}

/** href: optional link target. Defaults to the contact page; pass an anchor such as '#contact-forms' when already on it. */
export default function SantaRideBar({ locale, href }: { locale: Locale; href?: string }) {
  if (!FESTIVE_BOOKING.active) return null
  const isNl = locale === 'nl'
  const base = isNl ? '/nl' : ''
  const f = FESTIVE_BOOKING
  const fullText = isNl ? f.rideTextNl : f.rideTextEn
  const shortText = isNl ? f.rideShortNl : f.rideShortEn

  const sign = (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D4AF37] bg-[#1B2B5E] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white shadow-md shadow-[#1B2B5E]/20 md:px-4 md:text-xs">
      <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
      <span className="md:hidden">{shortText}</span>
      <span className="hidden md:inline">{fullText}</span>
    </span>
  )
  const rope = <span className="h-px w-4 bg-[#D4AF37] md:w-8" aria-hidden="true" />
  const santaSize = 'h-auto w-[76px] md:w-[132px]'

  return (
    <Link
      href={href ?? `${base}/${f.primarySlug}`}
      aria-label={fullText}
      className="group relative block h-[64px] overflow-hidden border-b border-[#1B2B5E]/10 bg-[#F7F8FC] bg-[radial-gradient(#1B2B5E1a_1px,transparent_1px)] bg-[length:18px_18px] md:h-[78px]"
    >
      {/* Animated tree GIF on the left (original artwork, public/images/seasonal/christmas-tree.gif) */}
      <Image
        src="/images/seasonal/christmas-tree.gif"
        alt={isNl ? 'Kerstboom met knipperende lichtjes' : 'Christmas tree with twinkling lights'}
        width={120}
        height={150}
        unoptimized
        className="absolute bottom-0.5 left-2 h-[56px] w-auto md:left-6 md:h-[72px]"
      />

      {/* Track starts right of the tree: the rider turns around before reaching it */}
      <div className="absolute inset-y-0 left-[56px] right-0 md:left-[92px]">
        <div className="absolute inset-y-0 left-1/2 flex -translate-x-1/2 items-center animate-santa-ride">
          <div className="grid">
            {/* Second half, riding right: sign trails behind on the left */}
            <div className="flex items-center opacity-0 [grid-area:1/1] animate-santa-face-right">
              {sign}
              {rope}
              <SantaSleigh className={`${santaSize} animate-santa-bob`} />
            </div>
            {/* First half, riding left: Santa flipped, sign trails on the right */}
            <div className="flex items-center [grid-area:1/1] animate-santa-face-left" aria-hidden="true">
              <span className="block scale-x-[-1]">
                <SantaSleigh className={`${santaSize} animate-santa-bob`} />
              </span>
              {rope}
              {sign}
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
