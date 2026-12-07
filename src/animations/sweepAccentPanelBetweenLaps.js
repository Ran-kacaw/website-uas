import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// T1: panel merah menyapu dari kiri, lalu keluar ke kanan, sambil menampilkan penanda LAP 01.
// Dipakai di ChapterDivider varian "sweep".
export function sweepAccentPanelBetweenLaps(dividerElement) {
  if (!dividerElement) return () => {}

  const panel = dividerElement.querySelector('.divider__panel')
  const marker = dividerElement.querySelector('.divider__marker')

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: dividerElement,
      start: 'top 78%',
      end: 'bottom 22%',
      scrub: 0.6,
    },
  })

  if (panel) {
    timeline
      .set(panel, { transformOrigin: '0% 50%' })
      .to(panel, { scaleX: 1, duration: 1, ease: 'none' })
      .set(panel, { transformOrigin: '100% 50%' })
      .to(panel, { scaleX: 0, duration: 1, ease: 'none' })
  }

  if (marker) {
    timeline.fromTo(
      marker,
      { autoAlpha: 0, y: 24 },
      { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' },
      0.35
    )
  }

  return () => {
    timeline.scrollTrigger && timeline.scrollTrigger.kill()
    timeline.kill()
  }
}

// T2: garis balap abstrak tergambar menyusuri pita, lalu penanda LAP 02 masuk.
// Garis ini dekoratif dan bukan peta sirkuit.
export function drawRacingLineBetweenLaps(dividerElement) {
  if (!dividerElement) return () => {}

  const path = dividerElement.querySelector('[data-racing-line]')
  const marker = dividerElement.querySelector('.divider__marker')

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: dividerElement,
      start: 'top 76%',
      end: 'bottom 24%',
      scrub: 0.6,
    },
  })

  if (path) {
    timeline.fromTo(
      path,
      { drawSVG: '0%' },
      { drawSVG: '100%', duration: 1.6, ease: 'none' },
      0
    )
  }

  if (marker) {
    timeline.fromTo(
      marker,
      { autoAlpha: 0, x: -30 },
      { autoAlpha: 1, x: 0, duration: 0.5, ease: 'power2.out' },
      0.7
    )
  }

  return () => {
    timeline.scrollTrigger && timeline.scrollTrigger.kill()
    timeline.kill()
  }
}
