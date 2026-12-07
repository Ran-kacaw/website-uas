import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// T0: gambar Hero mengecil dan menggelap, judul keluar ke atas saat About masuk.
// Dipasang pada pembungkus media, bukan pada lapisan yang dipegang loop zoom.
export function scrubHeroExit(heroElement) {
  if (!heroElement) return () => {}

  const mediaWrapper = heroElement.querySelector('.scene__media')
  const title = heroElement.querySelector('.scene__title')
  const column = heroElement.querySelector('.scene__column')

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: heroElement,
      start: 'bottom bottom',
      end: 'bottom top',
      scrub: 0.5,
    },
  })

  if (mediaWrapper) {
    timeline.to(mediaWrapper, { scale: 0.94, opacity: 0.55, ease: 'none' }, 0)
  }
  if (title) {
    timeline.to(title, { yPercent: -14, ease: 'none' }, 0)
  }
  if (column) {
    timeline.to(column, { opacity: 0.15, ease: 'none' }, 0)
  }

  return () => {
    timeline.scrollTrigger && timeline.scrollTrigger.kill()
    timeline.kill()
  }
}
