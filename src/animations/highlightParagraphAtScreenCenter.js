import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Menyorot paragraf yang sedang melintasi garis tengah layar; paragraf lain diredupkan lewat CSS.
// Dipakai di semua scene bacaan panjang (§7 master prompt).
export function highlightParagraphAtScreenCenter(rootElement) {
  const readingBlocks = gsap.utils.toArray('[data-reading-block]', rootElement)

  const createdTriggers = readingBlocks.map((blockElement) =>
    ScrollTrigger.create({
      trigger: blockElement,
      start: 'top 50%',
      end: 'bottom 50%',
      toggleClass: { targets: blockElement, className: 'is-reading-active' },
    })
  )

  document.documentElement.classList.add('js-focus')

  // Fungsi pembersih: dipanggil saat komponen dilepas atau saat Pause motion aktif.
  return () => {
    createdTriggers.forEach((trigger) => trigger.kill())
    document.documentElement.classList.remove('js-focus')
  }
}
