import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)

// Lima titik kecil berjalan terus mengelilingi lintasan Monza tanpa henti,
// memakai jalur asli sirkuit sebagai rel (MotionPath). Lintasannya sendiri
// tergambar sekali saat masuk layar dan selesai sebelum garis 50%.
const LAP_SECONDS = 16

export function animateMonzaDots(rootElement) {
  const tracks = gsap.utils.toArray('[data-monza-track]', rootElement)
  if (!tracks.length) return () => {}

  const cleanups = []

  tracks.forEach((trackElement) => {
    const pathElement = trackElement.querySelector('[data-track-path]')
    const sectors = gsap.utils.toArray('[data-track-sector]', trackElement)
    const dots = gsap.utils.toArray('[data-track-dot]', trackElement)
    if (!pathElement) return

    const draw = gsap.fromTo(
      sectors,
      { drawSVG: '0%' },
      {
        drawSVG: '100%',
        stagger: 0.08,
        ease: 'none',
        scrollTrigger: {
          trigger: trackElement,
          start: 'top 92%',
          end: 'top 55%',
          scrub: true,
        },
      }
    )

    const dotTweens = []
    dots.forEach((dot, index) => {
      const tween = gsap.to(dot, {
        motionPath: {
          path: pathElement,
          align: pathElement,
          alignOrigin: [0.5, 0.5],
        },
        duration: LAP_SECONDS,
        repeat: -1,
        ease: 'none',
      })
      // Semua titik langsung tersebar di sepanjang lintasan, lalu berjalan bersamaan.
      tween.progress(index / dots.length)
      dotTweens.push(tween)
    })

    // Titik disembunyikan lewat CSS secara bawaan, lalu dinyalakan setelah MotionPath
    // menempatkannya di lintasan. Tanpa gerakan, tidak ada titik menumpuk di pojok.
    gsap.set(dots, { opacity: 1 })

    cleanups.push(() => {
      if (draw.scrollTrigger) draw.scrollTrigger.kill()
      draw.kill()
      dotTweens.forEach((tween) => tween.kill())
    })
  })

  return () => cleanups.forEach((cleanup) => cleanup())
}
