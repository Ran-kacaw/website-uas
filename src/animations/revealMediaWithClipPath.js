import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Membuka media halaman dengan tirai clip-path dari bawah.
// Dipasang pada pembungkus media, bukan pada lapisan yang dipegang loop zoom.
// Mengikuti scroll dan selesai sebelum bagiannya melewati garis 50% layar.
export function revealMediaWithClipPath(target) {
  const mediaElements = gsap.utils.toArray(target)
  if (!mediaElements.length) return () => {}

  const tweens = mediaElements.map((mediaElement) =>
    gsap.fromTo(
      mediaElement,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        ease: 'none',
        scrollTrigger: {
          trigger: mediaElement,
          start: 'top 95%',
          end: 'top 55%',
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
