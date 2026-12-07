import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Membuat smooth scroll Lenis yang digerakkan ticker GSAP dan disinkronkan dengan ScrollTrigger.
// Dipakai sekali di provider (App) dan dihancurkan saat Pause motion aktif.
export function createSmoothScroll() {
  const lenis = new Lenis({ autoRaf: false })
  lenis.on('scroll', ScrollTrigger.update)

  const tick = (time) => lenis.raf(time * 1000)

  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  return {
    lenis,
    destroy: () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    },
  }
}
