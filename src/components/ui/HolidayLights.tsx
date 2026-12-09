'use client'

// String of holiday lights hanging in sagging spans (pure SVG + CSS, no dependencies).
// The number of spans and bulbs adapts to the container width. Respects prefers-reduced-motion.

import { useEffect, useRef, useState } from 'react'

const DEFAULT_COLORS = ['#ff3b3b', '#ffb020', '#22c55e', '#3b82f6', '#ff5fa2']

// Literal class strings so Tailwind generates them
const DELAYS = [
  '[animation-delay:0ms]',
  '[animation-delay:700ms]',
  '[animation-delay:300ms]',
  '[animation-delay:1100ms]',
  '[animation-delay:500ms]',
  '[animation-delay:1500ms]',
  '[animation-delay:200ms]',
  '[animation-delay:900ms]',
]

type Bulb = { x: number; y: number; angle: number; color: string; delay: string }

type Props = {
  /** Bulb colours, repeated along the wire in order */
  colors?: string[]
  /** twinkle: bulbs blink at different moments. steady: always on */
  pattern?: 'twinkle' | 'steady'
  /** Distance between bulbs along the wire, in px */
  spacing?: number
  /** Target distance between hanging points, in px (count adapts to width) */
  span?: number
  /** Extra wire per span, 0.01 to 0.4. Higher hangs lower */
  slack?: number
  /** Bulb scale */
  size?: number
  className?: string
}

const TOP = 6 // y of the hanging points
const BULB_LEN = 24 // socket + bulb length at size 1

export function HolidayLights({
  colors = DEFAULT_COLORS,
  pattern = 'twinkle',
  spacing = 36,
  span = 220,
  slack = 0.1,
  size = 1.15,
  className = '',
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // ── Geometry ───────────────────────────────────────────────
  const spans = Math.max(1, Math.round(width / span))
  const L = width / spans
  // Parabola sag for the requested slack: extra length ≈ 8s²/(3L) → s = L·√(3·slack/8)
  const sag = Math.min(46, L * Math.sqrt((3 * Math.min(0.4, Math.max(0.01, slack))) / 8))
  const height = Math.ceil(TOP + sag + BULB_LEN * size + 8)

  let wire = ''
  const bulbs: Bulb[] = []

  if (width > 0) {
    let colorIndex = 0
    for (let k = 0; k < spans; k++) {
      const x0 = k * L
      // Quadratic bezier with control at 2·sag gives a parabola of depth sag
      wire += `${k === 0 ? 'M' : ' L'}${x0},${TOP} Q${x0 + L / 2},${TOP + 2 * sag} ${x0 + L},${TOP}`

      // Sample the curve, then place bulbs every `spacing` px, centred in the span
      // so there is a clear gap at each hanging point
      const steps = 200
      const pts: { t: number; x: number; y: number; s: number }[] = []
      let travelledTotal = 0
      for (let i = 0; i <= steps; i++) {
        const t = i / steps
        const x = x0 + t * L
        const y = TOP + 4 * sag * t * (1 - t)
        if (i > 0) travelledTotal += Math.hypot(x - pts[i - 1].x, y - pts[i - 1].y)
        pts.push({ t, x, y, s: travelledTotal })
      }
      const margin = spacing * 0.6
      const count = Math.max(1, Math.floor((travelledTotal - 2 * margin) / spacing) + 1)
      let next = (travelledTotal - (count - 1) * spacing) / 2

      for (let i = 1; i <= steps; i++) {
        const { t, x, y, s: travelled } = pts[i]
        if (travelled >= next && next <= travelledTotal - margin + 0.5) {
          const slope = (4 * sag * (1 - 2 * t)) / L
          bulbs.push({
            x,
            y,
            angle: (Math.atan(slope) * 180) / Math.PI,
            color: colors[colorIndex % colors.length],
            delay: DELAYS[(colorIndex * 3) % DELAYS.length],
          })
          colorIndex++
          next += spacing
        }
      }
    }
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none relative h-[88px] w-full select-none ${className}`}
    >
      {width > 0 && (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="absolute left-0 top-0 overflow-visible">
          <defs>
            <filter id="hl-glow" x="-150%" y="-150%" width="400%" height="400%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>

          {/* Wire */}
          <path d={wire} fill="none" stroke="#6b6b6b" strokeWidth="1.4" strokeLinecap="round" />

          {/* Bulbs */}
          {bulbs.map((b, i) => (
            <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.angle}) scale(${size})`}>
              <g className={pattern === 'twinkle' ? `motion-safe:animate-twinkle ${b.delay}` : ''}>
                {/* Glow */}
                <ellipse cx="0" cy="15" rx="7" ry="9" fill={b.color} opacity="0.55" filter="url(#hl-glow)" />
                {/* Bulb (C9 teardrop) */}
                <path d="M-5,7 C-6.5,12 -4.5,20 0,22 C4.5,20 6.5,12 5,7 Z" fill={b.color} />
                {/* Gloss highlight */}
                <ellipse cx="-1.8" cy="12" rx="1.3" ry="3.2" fill="#ffffff" opacity="0.55" />
              </g>
              {/* Socket */}
              <rect x="-3.2" y="0" width="6.4" height="7.5" rx="1.2" fill="#3a3a3a" />
            </g>
          ))}
        </svg>
      )}
    </div>
  )
}
