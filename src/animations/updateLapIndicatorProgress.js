import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Menggerakkan garis progres indikator LAP dan menampilkannya hanya di rentang lap.
// Dipakai LapIndicator (§9): muncul mulai SECTION 03, hilang di akhir SECTION 09.
export function updateLapIndicatorProgress({
  indicatorElement,
  fillElement,
  rangeStartElement,
  rangeEndElement,
}) {
  if (!indicatorElement || !fillElement || !rangeStartElement || !rangeEndElement) {
    return () => {}
  }

  const progressMatcher = gsap.matchMedia()

  progressMatcher.add(
    { isDesktop: '(min-width: 901px)', isMobile: '(max-width: 900px)' },
    (context) => {
      const { isMobile } = context.conditions
      const property = isMobile ? 'scaleX' : 'scaleY'

      const progressTrigger = ScrollTrigger.create({
        trigger: rangeStartElement,
        start: 'top 60%',
        endTrigger: rangeEndElement,
        end: 'bottom 40%',
        onUpdate: (self) => gsap.set(fillElement, { [property]: self.progress }),
      })

      return () => progressTrigger.kill()
    }
  )

  const visibilityTrigger = ScrollTrigger.create({
    trigger: rangeStartElement,
    start: 'top 60%',
    endTrigger: rangeEndElement,
    end: 'bottom 40%',
    onToggle: (self) => indicatorElement.classList.toggle('is-visible', self.isActive),
  })

  return () => {
    visibilityTrigger.kill()
    progressMatcher.revert()
  }
}

// Menentukan nama lap yang tampil di indikator berdasarkan bagian yang sedang aktif.
// Dipanggil sekali dari LapIndicator dengan daftar bagian lap.
export function trackActiveLapName(lapEntries, onLapChange) {
  const triggers = lapEntries.map(({ element, name, count }, index) => {
    if (!element) return null
    return ScrollTrigger.create({
      trigger: element,
      start: 'top 60%',
      end: 'bottom 40%',
      onToggle: (self) => {
        if (self.isActive) onLapChange({ name, count, index })
      },
    })
  })

  return () => triggers.forEach((trigger) => trigger && trigger.kill())
}
