import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

// Kutipan Will Buxton menyala kata per kata mengikuti scroll.
// Satu-satunya elemen yang dikecualikan dari sorot-baca (§8.5 nomor 6).
export function highlightQuoteWordsOnScroll(quoteElement) {
  if (!quoteElement) return () => {}

  const split = SplitText.create(quoteElement, { type: 'words', wordsClass: 'quote-word' })

  gsap.set(split.words, { opacity: 0.24 })

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: quoteElement,
      start: 'top 78%',
      end: 'bottom 42%',
      scrub: 0.5,
    },
  })

  timeline.to(split.words, { opacity: 1, duration: 0.6, stagger: 0.06, ease: 'none' })

  return () => {
    timeline.scrollTrigger && timeline.scrollTrigger.kill()
    timeline.kill()
    split.revert()
  }
}
