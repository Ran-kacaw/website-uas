import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Garis balap di gutter kiri: tergambar saat halaman 2 menyentuh tepi atas layar,
// lalu memanjang mengikuti scroll sampai dokumen habis. Hanya transform scaleY
// yang dianimasikan, dan z-index-nya di bawah scrim serta indikator halaman.
export function revealRacingRail(railElement, triggerSection) {
  if (!railElement || !triggerSection) return () => {}

  const line = railElement.querySelector('[data-racing-line]')
  if (!line) return () => {}

  const growth = gsap.fromTo(
    line,
    { scaleY: 0 },
    {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: triggerSection,
        start: 'top top',
        end: 'max',
        scrub: true,
      },
    }
  )

  const show = () =>
    gsap.to(railElement, { autoAlpha: 1, duration: 0.45, ease: 'power2.out', overwrite: true })

  const hide = () =>
    gsap.to(railElement, { autoAlpha: 0, duration: 0.35, ease: 'power2.in', overwrite: true })

  const visibility = ScrollTrigger.create({
    trigger: triggerSection,
    start: 'top top',
    end: 'max',
    onEnter: show,
    onEnterBack: show,
    onLeaveBack: hide,
  })

  return () => {
    visibility.kill()
    if (growth.scrollTrigger) growth.scrollTrigger.kill()
    growth.kill()
    gsap.killTweensOf(railElement)
  }
}
