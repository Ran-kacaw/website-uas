import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Transisi di batas antar halaman. Tidak ada bagian baru yang ditambahkan:
// efeknya hanya lapisan gerak pada halaman yang sedang masuk.
//
// Dua keluarga, dan resepnya dipakai bergiliran supaya tidak semua batas
// bergerak dengan cara yang sama:
// - Halaman kertas  : bagian-bagian layout bergerak + tertutup tirai dari sisi berbeda.
// - Halaman foto/video : hanya elemen teksnya yang bergeser; latar video tidak pernah
//                        digeser, diskalakan, atau dipotong.
//
// Semua memakai scrub dengan akhir di 55% tinggi layar, jadi animasinya sudah
// selesai sebelum bagian itu melewati garis 50%.
// Tirai halaman kertas selalu bergerak vertikal: tepi tirai yang horizontal memotong
// baris, bukan kalimat, jadi teks tidak pernah terlihat terpotong separuh kata.
const PAPER_RECIPES = [
  { clip: 'inset(0% 0% 100% 0%)', y: 46, x: 0 },
  { clip: 'inset(0% 0% 100% 0%)', y: 0, x: 40 },
  { clip: 'inset(100% 0% 0% 0%)', y: -34, x: 0 },
  { clip: 'inset(100% 0% 0% 0%)', y: 0, x: -40 },
]

const PHOTO_RECIPES = [
  { x: 0, y: 34, stagger: 0.06 },
  { x: 42, y: 0, stagger: 0.05 },
  { x: 0, y: 54, stagger: 0.09 },
  { x: -42, y: 0, stagger: 0.05 },
  { x: 0, y: 22, stagger: 0.04 },
]

const scrollTriggerFor = (pageElement) => ({
  trigger: pageElement,
  start: 'top bottom',
  end: 'top 55%',
  scrub: true,
})

export function createSectionTransitions(pages) {
  const tweens = []
  let paperIndex = 0
  let photoIndex = 0

  pages.forEach((pageElement, index) => {
    if (index === 0) return

    const isPaperPage = !pageElement.classList.contains('page')

    if (isPaperPage) {
      const contentRoot = pageElement.querySelector('.paper-section') || pageElement
      const parts = gsap.utils
        .toArray(':scope > *', contentRoot)
        .filter(
          (part) =>
            !part.hasAttribute('data-sticker-float') && !part.hasAttribute('data-reveal-card')
        )
      if (!parts.length) return

      const recipe = PAPER_RECIPES[paperIndex % PAPER_RECIPES.length]
      paperIndex += 1

      tweens.push(
        gsap.fromTo(
          parts,
          { y: recipe.y, x: recipe.x, clipPath: recipe.clip },
          {
            y: 0,
            x: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            stagger: 0.05,
            ease: 'none',
            scrollTrigger: scrollTriggerFor(pageElement),
          }
        )
      )
      return
    }

    const movingBlocks = gsap.utils.toArray(
      '.page__content [data-reading-block], .page__content .display--closing, .page__content .note-card',
      pageElement
    )
    if (!movingBlocks.length) return

    const recipe = PHOTO_RECIPES[photoIndex % PHOTO_RECIPES.length]
    photoIndex += 1

    tweens.push(
      gsap.fromTo(
        movingBlocks,
        { x: recipe.x, y: recipe.y },
        {
          x: 0,
          y: 0,
          stagger: recipe.stagger,
          ease: 'none',
          scrollTrigger: scrollTriggerFor(pageElement),
        }
      )
    )
  })

  return () => {
    tweens.forEach((tween) => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill()
      tween.kill()
    })
  }
}
