import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Menampilkan empat fitur museum berurutan (01/04 sampai 04/04) saat masuk layar.
// Dipakai di SECTION 09; latar tetap satu gambar untuk seluruh scene.
export function revealMuseumFeaturesSequentially(listElement) {
  if (!listElement) return () => {}

  const items = gsap.utils.toArray('.museum-item', listElement)
  if (!items.length) return () => {}

  const batchTrigger = ScrollTrigger.batch(items, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) =>
      gsap.fromTo(
        batch,
        { autoAlpha: 0, y: 26 },
        { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.09 }
      ),
  })

  return () => batchTrigger.forEach((trigger) => trigger.kill())
}

// T4: referensi destinasi Motor Valley bergeser masuk dari kanan secara berurutan.
// Dipakai di SECTION 10.
export function slideMotorValleyReferencesIn(listElement) {
  if (!listElement) return () => {}

  const items = gsap.utils.toArray('.motor-valley-item', listElement)
  if (!items.length) return () => {}

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: listElement,
      start: 'top 88%',
      end: 'bottom 60%',
      scrub: 0.5,
    },
  })

  timeline.fromTo(
    items,
    { autoAlpha: 0, x: 44 },
    { autoAlpha: 1, x: 0, duration: 0.6, ease: 'power2.out', stagger: 0.12 }
  )

  return () => {
    timeline.scrollTrigger && timeline.scrollTrigger.kill()
    timeline.kill()
  }
}
