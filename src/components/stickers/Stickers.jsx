// Stiker dekoratif: semua digambar sendiri dengan SVG, bukan aset eksternal.
// Fungsinya pemanis visual, tidak menggantikan informasi. Semuanya aria-hidden.
import { useRef } from 'react'
import { MONZA_VIEWBOX, monzaSectors, monzaTrackPath } from '../../data/monzaTrack'

// Warna sektor gaya siaran F1: sektor 1 merah, sektor 2 biru, sektor 3 kuning.
const SECTOR_COLORS = ['#ce2318', '#2f6fd0', '#e8b52b']

export function CarSilhouette({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 240 84" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M6 62h16l8-13c3-5 8-8 14-8h22l18-16c3-3 8-5 12-5h40c6 0 12 2 16 6l14 15h26c8 0 14 3 18 9l8 12h12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="62" cy="66" r="14" stroke="currentColor" strokeWidth="2" />
      <circle cx="62" cy="66" r="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="182" cy="66" r="14" stroke="currentColor" strokeWidth="2" />
      <circle cx="182" cy="66" r="5" stroke="currentColor" strokeWidth="2" />
      <path d="M86 41h34M132 41h44" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    </svg>
  )
}

export function FlagRibbon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 180 120" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="flag-clip">
          <path d="M4 30c26-10 48 8 76 2s52-16 78-6v58c-26-10-50 0-78 6s-50-12-76-2V30Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#flag-clip)">
        <rect x="-10" y="0" width="210" height="120" fill="#009246" />
        <rect x="60" y="0" width="60" height="120" fill="#f1f2f1" />
        <rect x="120" y="0" width="80" height="120" fill="#ce2b37" />
      </g>
      <path
        d="M4 30c26-10 48 8 76 2s52-16 78-6v58c-26-10-50 0-78 6s-50-12-76-2V30Z"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.5"
      />
    </svg>
  )
}

export function RacingLine({ className = '', drawId = 'racing-line' }) {
  return (
    <svg className={className} viewBox="0 0 620 160" fill="none" aria-hidden="true" focusable="false">
      <path
        data-sticker-draw={drawId}
        d="M4 132C96 132 118 26 214 26s126 92 214 92 128-62 186-20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="10 8"
      />
    </svg>
  )
}

export function Speedometer({ className = '' }) {
  const ticks = Array.from({ length: 13 }).map((_, index) => {
    const angle = -120 + index * 20
    return (
      <line
        key={index}
        x1="100"
        y1="16"
        x2="100"
        y2={index % 3 === 0 ? 30 : 24}
        stroke="currentColor"
        strokeWidth={index % 3 === 0 ? 2 : 1}
        transform={`rotate(${angle} 100 100)`}
        opacity={index % 3 === 0 ? 1 : 0.6}
      />
    )
  })

  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      {ticks}
      <line data-meter-needle x1="100" y1="100" x2="100" y2="44" stroke="currentColor" strokeWidth="3" strokeLinecap="round" transform="rotate(-40 100 100)" />
      <circle cx="100" cy="100" r="5" fill="currentColor" />
    </svg>
  )
}

export function GpTicket({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 220 120" fill="none" aria-hidden="true" focusable="false">
      <path d="M6 14h208v28a10 10 0 0 0 0 36v28H6V78a10 10 0 0 0 0-36V14Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M64 14v92" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.6" />
      <path d="M18 34h34M18 46h24M18 58h32M18 70h20M18 82h30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      <rect x="80" y="30" width="118" height="10" fill="currentColor" opacity="0.35" />
      <rect x="80" y="50" width="86" height="6" fill="currentColor" opacity="0.22" />
      <rect x="80" y="64" width="104" height="6" fill="currentColor" opacity="0.22" />
      <circle cx="186" cy="88" r="12" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
    </svg>
  )
}

export function RaceNumber({ className = '', value = '1' }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true" focusable="false">
      <rect x="6" y="6" width="108" height="108" stroke="currentColor" strokeWidth="2" />
      <rect x="14" y="14" width="92" height="92" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <text
        x="60"
        y="86"
        textAnchor="middle"
        fontFamily="Titillium Web, sans-serif"
        fontSize="64"
        fontWeight="900"
        fill="currentColor"
        opacity="0.9"
      >
        {value}
      </text>
    </svg>
  )
}

export function MotorValleyMap({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 260 200" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M40 150 92 56l74-24 58 46-16 84-88 26-80-38Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="6 6"
        opacity="0.7"
      />
      <path d="M92 56 148 96l60-18M148 96l-16 84M148 96l-56 54" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      {[
        [92, 56],
        [148, 96],
        [208, 78],
        [132, 180],
        [40, 150],
      ].map(([cx, cy], index) => (
        <circle key={index} cx={cx} cy={cy} r="5" fill="currentColor" opacity="0.85" />
      ))}
      <circle cx="148" cy="96" r="12" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
    </svg>
  )
}

// Peta sirkuit Monza yang sebenarnya: geometri dari data OpenStreetMap (5.793 m),
// dipecah tiga sektor. Lima titik kecil berjalan mengelilingi lintasan lewat MotionPath.
export function MonzaTrack({ className = '' }) {
  const trackPathRef = useRef(null)

  return (
    <svg
      className={className}
      viewBox={MONZA_VIEWBOX}
      fill="none"
      aria-hidden="true"
      focusable="false"
      data-monza-track
    >
      {monzaSectors.map((pathData, index) => (
        <path
          key={index}
          d={pathData}
          stroke={SECTOR_COLORS[index]}
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          data-track-sector={index}
        />
      ))}

      {/* jalur tak terlihat yang dipakai MotionPath sebagai rel titik berjalan */}
      <path ref={trackPathRef} d={monzaTrackPath} fill="none" stroke="none" data-track-path />

      {[0, 1, 2, 3, 4].map((index) => (
        <circle
          key={index}
          className="track-dot"
          r="5.5"
          fill="#f7f1e6"
          stroke="#0a0908"
          strokeWidth="1.4"
          data-track-dot={index}
        />
      ))}
    </svg>
  )
}

export function CheckerBand({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 160 20" fill="none" aria-hidden="true" focusable="false">
      {Array.from({ length: 16 }).map((_, index) => (
        <rect
          key={index}
          x={index * 10}
          y={index % 2 === 0 ? 0 : 10}
          width="10"
          height="10"
          fill="currentColor"
          opacity={index % 2 === 0 ? 0.85 : 0.4}
        />
      ))}
    </svg>
  )
}
