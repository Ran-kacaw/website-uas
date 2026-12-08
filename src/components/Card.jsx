import { m } from 'motion/react'
import { MediaFrame } from './MediaFrame'

// Kartu gambar dengan bentuk yang bisa berbeda-beda: fun fact, fasilitas, destinasi.
// Semua isinya dari naskah, kecuali label kecil seperti FUN FACT.
export function Card({
  mediaId,
  label,
  title,
  text,
  caption,
  variant = 'fact',
  ratio = 'tall',
  tone = 'dark',
  className = '',
  style,
  children,
}) {
  const cardClass = [
    'card',
    tone === 'paper' ? 'card--paper' : '',
    variant === 'fact' ? 'card--fact' : '',
    variant === 'wide' ? 'card--wide' : '',
    ratio === 'tall' ? 'card--tall' : ratio === 'land' ? 'card--land' : 'card--cinema',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <m.article
      className={cardClass}
      style={style}
      data-reveal-card
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 240, damping: 26 }}
    >
      <div className="card__media">
        <MediaFrame mediaId={mediaId} layout="card" className="h-full w-full" />
      </div>

      {caption ? <div className="card__caption">{caption}</div> : null}

      {(label || title || text) && (
        <div className="card__body">
          {label ? <span className="label card__label">{label}</span> : null}
          {title ? <h3 className="card__title">{title}</h3> : null}
          {text ? <p className="card__text">{text}</p> : null}
        </div>
      )}

      {children}
    </m.article>
  )
}
