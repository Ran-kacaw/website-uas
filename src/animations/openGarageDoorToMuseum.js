import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// T3: garis finis menyapu pita, lalu bilah horizontal membuka seperti pintu garasi.
// Dipakai di ChapterDivider varian "garage".
export function openGarageDoorToMuseum(dividerElement) {
  if (!dividerElement) return () => {}

  const checker = dividerElement.querySelector('.divider__checker')
  const slats = gsap.utils.toArray('.divider__slats span', dividerElement)
  const marker = dividerElement.querySelector('.divider__marker')

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: dividerElement,
      start: 'top 78%',
      end: 'bottom 20%',
      scrub: 0.6,
    },
  })

  if (checker) {
    timeline.fromTo(checker, { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'none' }, 0)
  }

  if (slats.length) {
    timeline.to(
      slats,
      { scaleY: 0, duration: 0.8, ease: 'power2.inOut', stagger: { each: 0.02, from: 'start' } },
      0.5
    )
  }

  if (marker) {
    timeline.fromTo(
      marker,
      { autoAlpha: 0, y: 20 },
      { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' },
      0.9
    )
  }

  return () => {
    timeline.scrollTrigger && timeline.scrollTrigger.kill()
    timeline.kill()
  }
}

// T5: tiga penanda lap bergerak menuju tengah lalu meredup, menjadi pernyataan penutup.
// Dipakai di ChapterDivider varian "converge".
export function convergeLapMarkersIntoOutro(dividerElement) {
  if (!dividerElement) return () => {}

  const items = gsap.utils.toArray('.divider__converge-item', dividerElement)

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: dividerElement,
      start: 'top 80%',
      end: 'bottom 30%',
      scrub: 0.6,
    },
  })

  if (items.length) {
    timeline
      .fromTo(items, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.12 }, 0)
      .to(items, { x: (index) => (index - (items.length - 1) / 2) * -18, duration: 0.8, ease: 'power2.inOut' }, 0.6)
  }

  return () => {
    timeline.scrollTrigger && timeline.scrollTrigger.kill()
    timeline.kill()
  }
}
