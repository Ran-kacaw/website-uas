import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Membuka media halaman dengan tirai clip-path dari bawah, sekali per halaman.
// Dipasang pada pembungkus media, bukan pada lapisan yang dipegang loop zoom.
export function revealMediaWithClipPath(target) {
  const mediaElements = gsap.utils.toArray(target)
  if (!mediaElements.length) return () => {}

  const tweens = mediaElements.map((mediaElement) =>
    gsap.fromTo(
      mediaElement,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: mediaElement, start: 'top 92%', once: true },
      }
    )
  )

  return () =>
    tweens.forEach((tween) => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill()
      tween.kill()
    })
}
