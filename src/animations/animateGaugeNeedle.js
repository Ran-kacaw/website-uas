import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Sapuan idle jarum jam kecepatan: terus bergerak pelan di sekitar angka rendah,
// sesekali menyentuh sedikit lebih tinggi, lalu kembali. Bukan animasi sekali jalan.
// Kemunculan dial-nya sendiri memakai scrub dan selesai sebelum 50% layar.
const IDLE_LOW = -112
const IDLE_HIGH = -74
const IDLE_BLIP = -46

export function animateGaugeNeedle(rootElement) {
  const gauges = gsap.utils.toArray('[data-gauge]', rootElement)
  if (!gauges.length) return () => {}

  const cleanups = []

  gauges.forEach((gaugeElement) => {
    const needle = gaugeElement.querySelector('[data-gauge-needle]')
    if (!needle) return

    gsap.set(needle, { rotation: IDLE_LOW, svgOrigin: '110 110' })

    // Dial muncul sekali, selesai sebelum bagian ini melewati garis 50% layar.
    const reveal = gsap.fromTo(
      gaugeElement,
      { autoAlpha: 0, scale: 0.9, transformOrigin: '50% 50%' },
      {
        autoAlpha: 1,
        scale: 1,
        ease: 'power1.out',
        scrollTrigger: {
          trigger: gaugeElement,
          start: 'top 92%',
          end: 'top 58%',
          scrub: true,
        },
      }
    )

    const sweep = gsap.timeline({ repeat: -1, defaults: { ease: 'sine.inOut' } })
    sweep
      .to(needle, { rotation: IDLE_HIGH, duration: 1.7 })
      .to(needle, { rotation: -96, duration: 1.2 })
      .to(needle, { rotation: IDLE_BLIP, duration: 0.55, ease: 'power2.out' })
      .to(needle, { rotation: -88, duration: 1.9 })
      .to(needle, { rotation: IDLE_LOW, duration: 1.4 })
      .to(needle, { rotation: -104, duration: 1.1 })

    // Loop hanya berjalan saat dial terlihat, supaya tidak ada kerja sia-sia.
    const visibility = ScrollTrigger.create({
      trigger: gaugeElement,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (self.isActive ? sweep.play() : sweep.pause()),
    })
    sweep.pause()

    cleanups.push(() => {
      visibility.kill()
      sweep.kill()
      if (reveal.scrollTrigger) reveal.scrollTrigger.kill()
      reveal.kill()
    })
  })

  return () => cleanups.forEach((cleanup) => cleanup())
}
