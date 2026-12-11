import { m } from 'motion/react'
import { photoMosaic } from '../data/photoMosaic'
import { MediaPlaceholder } from './MediaPlaceholder'

// Tujuh kotak foto halaman 3. Dikembalikan sebagai potongan langsung (bukan pembungkus)
// supaya bisa ikut disebar bersama isi lain di satu kolom kanan yang sama.
//
// Untuk foto yang sudah terpasang, tinggi kotak mengikuti rasio asli fotonya (tidak
// dipotong object-cover) — ini pengecualian khusus grid ini. Slot yang belum ada
// fotonya tetap memakai kotak placeholder dengan rasio tetap seperti sebelumnya.
// GSAP mengurus kemunculan saat scroll (data-reveal-card), Motion hanya memegang hover.
export function PhotoMosaic({ items = photoMosaic }) {
  return (
    <>
      {items.map((item) => {
        const isFilled = Boolean(item.src)

        return (
          <m.figure
            key={item.id}
            className="p03__rail-item"
            style={{
              width: item.width,
              alignSelf: item.align === 'end' ? 'flex-end' : 'flex-start',
            }}
            data-reveal-card
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 240, damping: 26 }}
          >
            <div
              className="relative w-full overflow-hidden border border-fg/15 bg-white/[0.03]"
              style={isFilled ? undefined : { aspectRatio: item.ratio }}
            >
              {isFilled ? (
                <img
                  src={item.src}
                  alt={item.description}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              ) : (
                <MediaPlaceholder media={item} layout="card" />
              )}
            </div>
          </m.figure>
        )
      })}
    </>
  )
}
