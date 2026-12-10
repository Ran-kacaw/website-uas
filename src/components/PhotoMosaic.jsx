import { m } from 'motion/react'
import { photoMosaic } from '../data/photoMosaic'
import { MediaPlaceholder } from './MediaPlaceholder'

// Tujuh kotak foto halaman 3. Dikembalikan sebagai potongan langsung (bukan pembungkus)
// supaya bisa ikut disebar bersama kartu destinasi di satu kolom kanan yang sama.
// Semuanya placeholder berlabel; memasang foto cukup mengisi `src` di data/photoMosaic.js.
// GSAP mengurus kemunculan saat scroll (data-reveal-card), Motion hanya memegang hover.
export function PhotoMosaic({ items = photoMosaic }) {
  return (
    <>
      {items.map((item) => (
        <m.figure
          key={item.id}
          className="p03__rail-item"
          style={{ width: item.width, alignSelf: item.align === 'end' ? 'flex-end' : 'flex-start' }}
          data-reveal-card
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 240, damping: 26 }}
        >
          <div
            className="relative w-full overflow-hidden border border-ink/25 bg-paper-deep"
            style={{ aspectRatio: item.ratio }}
          >
            {item.src ? (
              <img
                src={item.src}
                alt={item.description}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            ) : (
              <MediaPlaceholder media={item} layout="card" />
            )}
          </div>
        </m.figure>
      ))}
    </>
  )
}
