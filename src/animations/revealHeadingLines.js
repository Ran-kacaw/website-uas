import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

// Membuka judul baris demi baris dari balik garis potong.
// Dipakai di Hero dan semua judul bagian. Geraknya mengikuti scroll (scrub) dan
// sudah selesai sebelum bagiannya melewati garis 50% tinggi layar.
export function revealHeadingLines(target, options = {}) {
  const { start = 'top 92%', end = 'top 58%' } = options
  const headingElements = gsap.utils.toArray(target)
  if (!headingElements.length) return () => {}

  const splitInstances = headingElements.map((headingElement) => {
    const split = SplitText.create(headingElement, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'heading-line',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 105,
          ease: 'power2.out',
          stagger: 0.06,
          scrollTrigger: {
            trigger: headingElement,
            start,
            end,
            scrub: true,
          },
        }),
    })
    return split
  })

  return () => splitInstances.forEach((split) => split.revert())
}
