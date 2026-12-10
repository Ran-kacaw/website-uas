import { useMemo } from 'react'

// Jarum jam kecepatan analog: garis bilangan 0-10, garis kecil di antaranya,
// zona merah di ujung, dan satu jarum. Jarumnya digerakkan GSAP di
// src/animations/animateGaugeNeedle.js (sapuan idle tanpa henti).
//
// Angka dan garis dihitung dari satu rentang sudut supaya semuanya tetap sejajar
// kalau ukuran dial diubah.
const CX = 110
const CY = 110
const START_ANGLE = -130
const SWEEP = 260
const RING = 96
const NUMBER_RADIUS = 70

const angleFor = (value) => START_ANGLE + (value / 10) * SWEEP

const pointOn = (radius, angle) => {
  const rad = (angle * Math.PI) / 180
  return [CX + radius * Math.sin(rad), CY - radius * Math.cos(rad)]
}

// Busur untuk zona merah di ujung dial.
const arcPath = (fromValue, toValue, radius) => {
  const [x1, y1] = pointOn(radius, angleFor(fromValue))
  const [x2, y2] = pointOn(radius, angleFor(toValue))
  const largeArc = ((toValue - fromValue) / 10) * SWEEP > 180 ? 1 : 0
  return `M${x1.toFixed(2)} ${y1.toFixed(2)} A${radius} ${radius} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`
}

export function SpeedometerGauge({ className = '' }) {
  const ticks = useMemo(() => {
    const marks = []
    for (let step = 0; step <= 20; step += 1) {
      const value = step / 2
      const angle = angleFor(value)
      const major = step % 2 === 0
      const outer = RING
      const inner = major ? RING - 14 : RING - 7
      const [x1, y1] = pointOn(inner, angle)
      const [x2, y2] = pointOn(outer, angle)
      marks.push({ value, major, x1, y1, x2, y2 })
    }
    return marks
  }, [])

  return (
    <svg
      className={className}
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      focusable="false"
      data-gauge
    >
      <circle cx={CX} cy={CY} r={RING + 6} stroke="currentColor" strokeWidth="1" opacity="0.28" />
      <circle cx={CX} cy={CY} r={RING - 24} stroke="currentColor" strokeWidth="1" opacity="0.16" />

      {/* zona merah */}
      <path
        d={arcPath(7.6, 10, RING + 3)}
        stroke="var(--color-accent, #ce2318)"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {ticks.map((tick) => (
        <line
          key={tick.value}
          x1={tick.x1}
          y1={tick.y1}
          x2={tick.x2}
          y2={tick.y2}
          stroke="currentColor"
          strokeWidth={tick.major ? 2 : 1}
          strokeLinecap="round"
          opacity={tick.major ? 0.95 : 0.5}
        />
      ))}

      {ticks
        .filter((tick) => tick.major)
        .map((tick) => {
          const [x, y] = pointOn(NUMBER_RADIUS, angleFor(tick.value))
          return (
            <text
              key={`n-${tick.value}`}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily="IBM Plex Mono, ui-monospace, monospace"
              fontSize="10"
              fontWeight="500"
              fill="currentColor"
              opacity="0.8"
            >
              {tick.value}
            </text>
          )
        })}

      {/* jarum: satu grup yang diputar GSAP, poros tetap di titik tengah */}
      <g data-gauge-needle>
        <path
          d={`M${CX} ${CY} L${CX - 3.4} ${CY - 12} L${CX} ${CY - 76} L${CX + 3.4} ${CY - 12} Z`}
          fill="var(--color-accent, #ce2318)"
        />
      </g>
      <circle cx={CX} cy={CY} r="7" fill="var(--color-night, #0a0908)" stroke="currentColor" strokeWidth="1.5" />
      <circle cx={CX} cy={CY} r="2.4" fill="var(--color-accent, #ce2318)" />
    </svg>
  )
}
