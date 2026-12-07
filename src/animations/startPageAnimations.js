import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { createScenePhotoLoop, connectScrollVelocityToSceneLoops } from './scenePhotoLoop'
import { highlightParagraphAtScreenCenter } from './highlightParagraphAtScreenCenter'
import { revealHeadingLines } from './revealHeadingLines'
import {
  hideNavbarOnScrollDownShowOnScrollUp,
  revealMediaWithClipPath,
} from './revealMediaWithClipPath'
import { scrubHeroExit } from './scrubHeroExit'
import {
  drawRacingLineBetweenLaps,
  sweepAccentPanelBetweenLaps,
} from './sweepAccentPanelBetweenLaps'
import { convergeLapMarkersIntoOutro, openGarageDoorToMuseum } from './openGarageDoorToMuseum'
import { highlightQuoteWordsOnScroll } from './highlightQuoteWordsOnScroll'
import {
  revealMuseumFeaturesSequentially,
  slideMotorValleyReferencesIn,
} from './revealMuseumFeaturesSequentially'
import { trackActiveLapName, updateLapIndicatorProgress } from './updateLapIndicatorProgress'

gsap.registerPlugin(ScrollTrigger)

// Menyiapkan seluruh animasi halaman setelah preloader selesai: loop scene, reveal judul,
// sorot-baca, navbar, transisi bab, indikator LAP, kutipan, dan penutup.
// Mengembalikan satu fungsi pembersih supaya tidak ada ScrollTrigger yang tertinggal.
export function startPageAnimations({ root = document, onLapChange }) {
  const cleanups = []

  // Loop zoom tiap scene, hanya berjalan saat scene terlihat.
  root.querySelectorAll('[data-scene]').forEach((sceneElement) => {
    const created = createScenePhotoLoop(sceneElement)
    if (created) cleanups.push(created.destroy)
  })

  cleanups.push(connectScrollVelocityToSceneLoops())

  // Judul: baris demi baris dari balik garis potong.
  cleanups.push(revealHeadingLines('.heading-display'))

  // Media: tirai clip-path saat scene masuk.
  cleanups.push(revealMediaWithClipPath('.scene__media'))

  // Sorot-baca paragraf di garis tengah.
  cleanups.push(highlightParagraphAtScreenCenter(root))

  // Navbar dan keluarnya Hero.
  cleanups.push(hideNavbarOnScrollDownShowOnScrollUp(root.querySelector('[data-navbar]')))
  cleanups.push(scrubHeroExit(root.querySelector('#hero')))

  // Transisi bab.
  cleanups.push(sweepAccentPanelBetweenLaps(root.querySelector('[data-divider="sweep"]')))
  cleanups.push(drawRacingLineBetweenLaps(root.querySelector('[data-divider="racing"]')))
  cleanups.push(openGarageDoorToMuseum(root.querySelector('[data-divider="garage"]')))
  cleanups.push(convergeLapMarkersIntoOutro(root.querySelector('[data-divider="converge"]')))

  // Kutipan, fitur museum, dan referensi Motor Valley.
  cleanups.push(highlightQuoteWordsOnScroll(root.querySelector('[data-quote]')))
  cleanups.push(revealMuseumFeaturesSequentially(root.querySelector('[data-museum-list]')))
  cleanups.push(slideMotorValleyReferencesIn(root.querySelector('[data-motor-valley-list]')))

  // Indikator LAP: garis progres dan nama lap aktif.
  const indicatorElement = root.querySelector('[data-lap-indicator]')
  const fillElement = indicatorElement && indicatorElement.querySelector('.lap-indicator__fill')
  const lapRangeStart = root.querySelector('#ferrari')
  const lapRangeEnd = root.querySelector('#museum-expect')

  cleanups.push(
    updateLapIndicatorProgress({
      indicatorElement,
      fillElement,
      rangeStartElement: lapRangeStart,
      rangeEndElement: lapRangeEnd,
    })
  )

  cleanups.push(
    trackActiveLapName(
      [
        { element: root.querySelector('#ferrari'), name: 'Ferrari & Tifosi', count: '01' },
        { element: root.querySelector('#monza'), name: 'Monza', count: '02' },
        { element: root.querySelector('#museum'), name: 'Ferrari Museum', count: '03' },
      ],
      onLapChange
    )
  )

  // Huruf bisa mengubah tinggi halaman; hitung ulang posisi setelah siap.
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
