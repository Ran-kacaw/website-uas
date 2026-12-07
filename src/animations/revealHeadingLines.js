import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

// Membuka judul baris demi baris dari balik garis potong, sekali per judul.
// Dipakai di Hero dan semua judul bagian.
export function revealHeadingLines(target, options = {}) {
  const { start = 'top 84%', delay = 0 } = options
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
          duration: 0.95,
          delay,
          ease: 'power3.out',
          stagger: 0.075,
          scrollTrigger: {
            trigger: headingElement,
            start,
            once: true,
          },
        }),
    })
    return split
  })

  return () => splitInstances.forEach((split) => split.revert())
}
