'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import AddToCartButton from '@/components/cart/AddToCartButton'
import {
  CHRISTMAS_ID_PREFIX,
  CHRISTMAS_SECTIONS,
  type ChristmasItem,
  type ChristmasSection,
} from '@/lib/christmas-menu'
import type { DietaryTag } from '@/types'
import type { Locale } from '@/lib/useTranslations'

function formatPrice(price: number): string {
  return price % 1 === 0 ? `€${price}` : `€${price.toFixed(2)}`
}

const BADGES: { key: DietaryTag; letter: string; label: string }[] = [
  { key: 'veg', letter: 'V', label: 'Vegetarian' },
  { key: 'vegan', letter: 'VG', label: 'Vegan' },
  { key: 'glutenFree', letter: 'G', label: 'Gluten free' },
  { key: 'halal', letter: 'H', label: 'Halal' },
]

function Badges({ dietary }: { dietary: DietaryTag[] }) {
  const active = BADGES.filter((b) => dietary.includes(b.key))
  if (active.length === 0) return null
  return (
    <span className="mt-2 flex flex-wrap gap-1.5">
      {active.map((b) => (
        <span
          key={b.key}
          title={b.label}
          className="flex h-4 min-w-4 items-center justify-center rounded-full border border-[#06068a] px-1 text-[9px] font-semibold leading-none text-[#06068a]"
        >
          {b.letter}
        </span>
      ))}
    </span>
  )
}

function ChristmasCard({ item, section, isNl }: { item: ChristmasItem; section: ChristmasSection; isNl: boolean }) {
  const [optionId, setOptionId] = useState(item.options?.[0]?.id ?? '')
  const option = item.options?.find((o) => o.id === optionId)
  const price = item.price ?? section.price
  const image = option?.image ?? item.image
  const displayName = isNl ? item.nameNl ?? item.name : item.name

  // One cart line per dish and per choice, always with the Christmas price
  const cartId = `${CHRISTMAS_ID_PREFIX}${item.id}${option ? `-${option.id}` : ''}`
  const cartName = option ? option.cartName ?? `${item.name} (${option.label})` : item.name

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-white transition-shadow duration-300 hover:shadow-lg">
      <div>
        <div className="relative aspect-[4/3] bg-white">
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#FFFAF5] to-[#F7F8FC]">
            <span className="font-vibes text-5xl text-[#C7A348]/40">{item.name.charAt(0)}</span>
          </div>
          {image && (
            <Image
              key={image}
              src={image}
              alt={`${displayName} on the Christmas menu at Chopras Indian Restaurant Den Haag`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
              className="object-contain p-2"
            />
          )}
        </div>

        <div className="px-4 pt-3">
          <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C7A348]">
            {item.festiveName}
          </span>
          <h3 className="mt-1 font-vibes text-xl leading-tight text-[#06068a]">{displayName}</h3>
          {!item.isDrink && <Badges dietary={item.dietary} />}
          <p className="mt-2 text-sm leading-relaxed text-[#1A1A1A]/70">
            {isNl ? item.descriptionNl : item.description}
          </p>

          {item.options && (
            <label className="mt-3 block">
              <span className="sr-only">{isNl ? 'Maak een keuze' : 'Choose an option'}</span>
              <select
                value={optionId}
                onChange={(e) => setOptionId(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-[#1A1A1A] focus:border-[#06068a] focus:outline-none"
              >
                {item.options.map((o) => (
                  <option key={o.id} value={o.id}>
                    {isNl ? o.labelNl ?? o.label : o.label}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between px-4 pb-4 pt-3">
        <span className="text-lg text-[#06068a]">{formatPrice(price)}</span>
        <AddToCartButton
          dish={{
            id: cartId,
            name: cartName,
            price,
            category: isNl ? 'Kerstmenu' : 'Christmas menu',
            image,
            isHalal: item.dietary.includes('halal'),
            isVeg: item.dietary.includes('veg') || item.dietary.includes('vegan'),
          }}
        />
      </div>
    </article>
  )
}

export default function ChristmasMenu({ locale }: { locale: Locale }) {
  const isNl = locale === 'nl'

  return (
    <div id="menu-items" className="scroll-mt-28 bg-[#F7F8FC]">
      {/* Intro */}
      <div className="px-6 pt-10 md:px-16">
        <div className="mx-auto max-w-7xl rounded-2xl bg-gradient-to-r from-[#06068a] via-[#0000B3] to-[#06068a] px-6 py-6 text-center shadow-lg shadow-[#06068a]/20">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
            <Sparkles className="h-3.5 w-3.5" />
            {isNl ? '24, 25 en 26 december' : '24, 25 and 26 December'}
          </span>
          <h2 className="mt-2 font-vibes text-3xl leading-[1.3] text-white md:text-4xl">
            {isNl ? 'Ons Kerstmenu' : 'Our Christmas Menu'}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-white/85 md:text-base">
            {isNl
              ? 'Op deze drie dagen serveren wij uitsluitend ons kerstmenu, ook voor afhalen en bezorgen. Prijzen gelden per stuk.'
              : 'On these three days we serve only our Christmas menu, also for pickup and delivery. Prices are per item.'}
          </p>
        </div>
      </div>

      {/* Section navigation */}
      <nav
        aria-label={isNl ? 'Kerstmenu categorieën' : 'Christmas menu sections'}
        className="sticky top-[92px] z-10 mt-6 w-full overflow-x-auto border-b border-gray-100 bg-white"
      >
        <div className="mx-auto flex w-max items-center gap-1 px-6 py-3">
          {CHRISTMAS_SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="flex-none whitespace-nowrap rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-[#1A1A1A]/70 transition-colors hover:border-[#06068a] hover:text-[#06068a]"
            >
              {(isNl ? s.titleNl : s.title).split(' - ')[0]}
            </a>
          ))}
        </div>
      </nav>

      {/* Sections */}
      <div className="mx-auto max-w-7xl space-y-14 px-6 pb-12 pt-8 md:px-16">
        {CHRISTMAS_SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-44" aria-labelledby={`h-${section.id}`}>
            <div className="mb-6">
              <div className="flex flex-wrap items-center gap-3">
                <h2 id={`h-${section.id}`} className="font-vibes text-3xl text-[#06068a] md:text-4xl">
                  {isNl ? section.titleNl : section.title}
                </h2>
                <span className="rounded-full bg-[#D4AF37]/15 px-3 py-1 text-sm font-semibold text-[#8a6d1f]">
                  {formatPrice(section.price)} {isNl ? 'per stuk' : 'each'}
                </span>
              </div>
              {(section.noteEn || section.noteNl) && (
                <p className="mt-2 text-sm text-[#1A1A1A]/70">{isNl ? section.noteNl : section.noteEn}</p>
              )}
            </div>
            <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {section.items.map((item) => (
                <ChristmasCard key={item.id} item={item} section={section} isNl={isNl} />
              ))}
            </div>
          </section>
        ))}

        <p className="rounded-2xl border border-[#D4AF37]/30 bg-white px-5 py-4 text-center text-sm text-[#1A1A1A]/80">
          {isNl
            ? 'Heeft u een allergie? Laat het ons weten. Wilt u uw gerecht mild, medium of pittig? Vermeld het in de opmerkingen bij uw bestelling.'
            : 'Do you have any allergies? Please let us know. Would you like your dish mild, medium or spicy? Add it to the notes with your order.'}
        </p>
      </div>
    </div>
  )
}
