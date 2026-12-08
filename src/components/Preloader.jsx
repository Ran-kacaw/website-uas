import { useRef } from 'react'

// Layar pembuka (§6): bendera 24 potong, angka persentase, nama brand, tombol Skip.
// Semua gerakannya dipegang GSAP lewat playFlagPreloaderTimeline.
export function Preloader({ brands, onFinished, onSkip, rootRef }) {
  const slices = Array.from({ length: 24 }).map((_, index) => {
    const color = index < 8 ? 'green' : index < 16 ? 'white' : 'red'
    return <span className="preloader__slice" data-color={color} key={index} />
  })

  return (
    <div className="preloader" ref={rootRef} role="dialog" aria-modal="true" aria-label="Memuat">
      <div className="preloader__stage">
        <div className="preloader__flag" aria-hidden="true">
          {slices}
        </div>

        <p className="preloader__counter">
          <span data-preloader-counter>0%</span>
        </p>

        <ul className="preloader__brands" aria-hidden="true">
          {brands.map((brand) => (
            <li className="preloader__brand" data-appears-at={brand.appearsAt} key={brand.name}>
              {brand.name}
            </li>
          ))}
        </ul>
      </div>

      <div className="preloader__footer">
        <span className="preloader__note">ITALIA</span>
        <button type="button" className="preloader__skip" onClick={onSkip}>
          Skip
        </button>
      </div>
    </div>
  )
}

// Mengambil satu kali selesai memuat: huruf siap + gambar Hero (atau placeholder) siap.
export function createHeroReadyPromise() {
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve()
  const heroImage = document.querySelector('#opening .page__media img')

  const imageReady = heroImage
    ? heroImage.decode
      ? heroImage.decode().catch(() => {})
      : Promise.resolve()
    : Promise.resolve()

  return Promise.all([fontsReady, imageReady])
}

export function usePreloaderRef() {
  return useRef(null)
}
