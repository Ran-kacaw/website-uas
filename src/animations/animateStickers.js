import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin)

// Menghidupkan stiker dekoratif: mengapung pelan, garis tergambar, bendera bergoyang,
// dan jarum speedometer bergerak. Semua memakai transform/opacity agar ringan.
export function animateStickers(rootElement) {
  const floaters = gsap.utils.toArray('[data-sticker-float]', rootElement)
  const drawnPaths = gsap.utils.toArray('[data-sticker-draw]', rootElement)
  const flags = gsap.utils.toArray('[data-sticker-flag]', rootElement)
  const needles = gsap.utils.toArray('[data-meter-needle]', rootElement)

  const tweens = []

  floaters.forEach((element, index) => {
    tweens.push(
      gsap.to(element, {
        y: index % 2 === 0 ? -14 : 12,
        x: index % 3 === 0 ? 8 : -6,
        duration: 6 + index * 0.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    )
  })

  drawnPaths.forEach((path) => {
    tweens.push(
      gsap.fromTo(
        path,
        { drawSVG: '0%' },
        {
          drawSVG: '100%',
          duration: 1.7,
          ease: 'power2.out',
          scrollTrigger: { trigger: path, start: 'top 92%', once: true },
        }
      )
    )
  })

  flags.forEach((flag) => {
    tweens.push(
      gsap.to(flag, {
        skewX: 3.5,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    )
  })

  needles.forEach((needle) => {
    tweens.push(
      gsap.fromTo(
        needle,
        { rotation: -46 },
        {
          rotation: 54,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          svgOrigin: '100 100',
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
