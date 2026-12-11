import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Gradasi merah di kaki layar punya dua lapis gerak:
// 1. muncul saat tepi atas halaman 3 menyentuh tepi atas layar, bertahan sampai
//    halaman terakhir, dan memudar lagi begitu pengunjung naik ke halaman 2 atau 1;
// 2. napas pelan tanpa henti yang hanya menambah pekat titik paling bawah gradasi
//    lewat custom property --scrim-glow. Bentuk gradasinya tidak berubah.
const GLOW_LOW = 0.62
const GLOW_HIGH = 0.8

export function revealBottomScrim(scrimElement, triggerSection) {
  if (!scrimElement || !triggerSection) return () => {}

  const breathe = gsap.fromTo(
    scrimElement,
    { '--scrim-glow': GLOW_LOW },
    {
      '--scrim-glow': GLOW_HIGH,
      duration: 4.2,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      paused: true,
    }
  )

  const show = () => {
    gsap.to(scrimElement, { autoAlpha: 1, duration: 0.6, ease: 'power2.out', overwrite: true })
    breathe.play()
  }

  const hide = () => {
    gsap.to(scrimElement, { autoAlpha: 0, duration: 0.45, ease: 'power2.in', overwrite: true })
    breathe.pause()
  }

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
    breathe.kill()
    gsap.killTweensOf(scrimElement)
  }
}
