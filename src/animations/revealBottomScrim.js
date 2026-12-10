import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Gradasi merah di kaki layar. Muncul tepat saat tepi atas halaman 3 menyentuh
// tepi atas layar, bertahan sampai halaman terakhir, dan memudar lagi begitu
// pengunjung naik kembali ke halaman 2 atau 1.
export function revealBottomScrim(scrimElement, triggerSection) {
  if (!scrimElement || !triggerSection) return () => {}

  const show = () =>
    gsap.to(scrimElement, { autoAlpha: 1, duration: 0.6, ease: 'power2.out', overwrite: true })

  const hide = () =>
    gsap.to(scrimElement, { autoAlpha: 0, duration: 0.45, ease: 'power2.in', overwrite: true })

  const trigger = ScrollTrigger.create({
    trigger: triggerSection,
    start: 'top top',
    end: 'max',
    onEnter: show,
    onEnterBack: show,
    onLeaveBack: hide,
  })

  return () => {
    trigger.kill()
    gsap.killTweensOf(scrimElement)
  }
}
