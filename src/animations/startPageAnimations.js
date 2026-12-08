import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { connectScrollVelocityToSceneLoops, createScenePhotoLoop } from './scenePhotoLoop'
import { highlightParagraphAtScreenCenter } from './highlightParagraphAtScreenCenter'
import { revealHeadingLines } from './revealHeadingLines'
import { revealMediaWithClipPath } from './revealMediaWithClipPath'
import { revealCardsOnScroll, trackActivePageNumber } from './trackActivePageNumber'
import { animateStickers } from './animateStickers'

gsap.registerPlugin(ScrollTrigger)

// Menyiapkan seluruh animasi setelah preloader selesai: loop latar, reveal judul,
// sorot-baca, kartu, stiker, dan indikator nomor halaman.
// Mengembalikan satu fungsi pembersih supaya tidak ada ScrollTrigger yang tertinggal.
export function startPageAnimations({ root = document, onPageChange, pageFillElement }) {
  const cleanups = []

  root.querySelectorAll('[data-page]').forEach((pageElement) => {
    const created = createScenePhotoLoop(pageElement)
    if (created) cleanups.push(created.destroy)
  })

  cleanups.push(connectScrollVelocityToSceneLoops())
  cleanups.push(revealHeadingLines('.display'))
  cleanups.push(revealMediaWithClipPath('.page__media'))
  cleanups.push(highlightParagraphAtScreenCenter(root))
  cleanups.push(revealCardsOnScroll(root))
  cleanups.push(animateStickers(root))

  cleanups.push(
    trackActivePageNumber({
      pages: gsap.utils.toArray('[data-page]', root),
      onPageChange,
      fillElement: pageFillElement,
    })
  )

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh())
  }

  return () => {
    cleanups.forEach((cleanup) => {
      if (typeof cleanup === 'function') cleanup()
    })
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
  }
}
