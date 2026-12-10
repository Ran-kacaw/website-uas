import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Mengikuti halaman yang sedang dibaca dan melaporkan nomornya ke indikator.
// Dipakai untuk HALAMAN 01/10 sampai 10/10; subbagian dan card tidak dihitung.
export function trackActivePageNumber({ pages, onPageChange, fillElement }) {
  if (!pages.length) return () => {}

  const pageTriggers = pages.map((pageElement) => {
    const number = pageElement.dataset.pageNumber
    const surface = pageElement.dataset.surface || 'dark'

    return ScrollTrigger.create({
      trigger: pageElement,
      start: 'top 55%',
      end: 'bottom 55%',
      onToggle: (self) => {
        if (self.isActive) onPageChange({ number, surface })
      },
    })
  })

  const progressTrigger = ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      if (fillElement) gsap.set(fillElement, { scaleX: self.progress })
    },
  })

  return () => {
    pageTriggers.forEach((trigger) => trigger.kill())
    progressTrigger.kill()
  }
}

// Kartu gambar masuk dengan tirai dan naik sedikit saat menyentuh viewport.
// Dipakai di semua card: fun fact, fasilitas, destinasi, galeri, kotak foto halaman 3.
// Satu trigger per kartu, mengikuti scroll, selesai sebelum kartu melewati garis 50% layar.
export function revealCardsOnScroll(rootElement) {
  const cards = gsap.utils.toArray('[data-reveal-card]', rootElement)
  if (!cards.length) return () => {}

  const tweens = cards.map((card) =>
    gsap.fromTo(
      card,
      { y: 34, clipPath: 'inset(0% 0% 100% 0%)' },
      {
        y: 0,
        clipPath: 'inset(0% 0% 0% 0%)',
        ease: 'none',
        scrollTrigger: {
          trigger: card,
          start: 'top 94%',
          end: 'top 62%',
          scrub: true,
        },
      }
    )
  )

  return () =>
    tweens.forEach((tween) => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill()
      tween.kill()
    })
}
