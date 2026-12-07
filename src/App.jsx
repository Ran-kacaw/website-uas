import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'motion/react'

import { Navbar } from './components/Navbar'
import { Preloader, createHeroReadyPromise } from './components/Preloader'
import { LapIndicator } from './components/LapIndicator'
import { SceneSection } from './components/SceneSection'
import { ReadingBlock } from './components/ReadingBlock'
import { QuoteBlock } from './components/QuoteBlock'
import { ChapterDivider } from './components/ChapterDivider'
import { MuseumFeatureList } from './components/MuseumFeatureList'
import { MotorValleyRow } from './components/MotorValleyRow'
import { AboutProject } from './components/AboutProject'
import { References } from './components/References'

import { createSmoothScroll } from './lib/createSmoothScroll'
import { useMotionEnabled } from './hooks/useMotionEnabled'
import { startPageAnimations } from './animations/startPageAnimations'
import { playFlagPreloaderTimeline } from './animations/playFlagPreloaderTimeline'

import { preloaderBrands } from './data/toolsAndLogos'
import {
  ferrariSection,
  heroSection,
  monzaExperienceSection,
  monzaGrandPrixSection,
  monzaSection,
  motorValleySection,
  museumExpectSection,
  museumSection,
  outroSection,
  tifosiSection,
  whyItalySection,
} from './data/content'

// Layar pembuka hanya tampil sekali per sesi browser. Kalau storage diblokir, tetap tampil.
function readPreloaderSessionFlag() {
  try {
    return sessionStorage.getItem('italia-preloader-seen') === '1'
  } catch (error) {
    return false
  }
}

// Menyimpan penanda bahwa layar pembuka sudah dilihat di sesi ini.
function markPreloaderAsSeen() {
  try {
    sessionStorage.setItem('italia-preloader-seen', '1')
  } catch (error) {
    /* storage bisa tidak tersedia; abaikan */
  }
}

const initialLap = { count: '01', name: 'Ferrari & Tifosi' }

export default function App() {
  const { motionEnabled, toggleMotion } = useMotionEnabled()
  const [activeLap, setActiveLap] = useState(initialLap)
  const [isMenuOpen, setMenuOpen] = useState(false)
  const [showPreloader, setShowPreloader] = useState(
    () => motionEnabled && !readPreloaderSessionFlag()
  )

  const lenisRef = useRef(null)
  const preloaderRootRef = useRef(null)
  const preloaderTimelineRef = useRef(null)

  // Smooth scroll dibuat sekali dan dihancurkan saat Pause motion aktif.
  useEffect(() => {
    if (!motionEnabled) return undefined

    const { lenis, destroy } = createSmoothScroll()
    lenisRef.current = lenis

    return () => {
      destroy()
      lenisRef.current = null
    }
  }, [motionEnabled])

  // Kunci scroll hanya selama layar pembuka tampil.
  useEffect(() => {
    if (!showPreloader) return undefined

    document.documentElement.classList.add('is-scroll-locked')
    lenisRef.current && lenisRef.current.stop()

    return () => {
      document.documentElement.classList.remove('is-scroll-locked')
      lenisRef.current && lenisRef.current.start()
    }
  }, [showPreloader])

  // Seluruh animasi halaman dimulai setelah layar pembuka selesai.
  useEffect(() => {
    if (!motionEnabled || showPreloader) return undefined

    const cleanup = startPageAnimations({
      root: document,
      onLapChange: setActiveLap,
    })

    return cleanup
  }, [motionEnabled, showPreloader])

  // Menjalankan timeline layar pembuka begitu komponennya terpasang.
  useEffect(() => {
    if (!showPreloader || !preloaderRootRef.current) return undefined

    const timelineController = playFlagPreloaderTimeline({
      root: preloaderRootRef.current,
      readyPromise: createHeroReadyPromise(),
      onFinished: () => {
        markPreloaderAsSeen()
        setShowPreloader(false)
      },
    })

    preloaderTimelineRef.current = timelineController
    return () => timelineController.destroy()
  }, [showPreloader])

  const finishPreloaderNow = useCallback(() => {
    if (preloaderTimelineRef.current) preloaderTimelineRef.current.finishNow()
  }, [])

  // Menggulir ke bagian lewat Lenis supaya halus dan tetap memakai satu scrollbar.
  const scrollToSection = useCallback((target) => {
    setMenuOpen(false)
    const element = document.getElementById(target)
    if (!element) return

    if (lenisRef.current) {
      lenisRef.current.scrollTo(element, { offset: -56, duration: 1.1 })
    } else {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  // Scroll dikunci saat laci menu terbuka.
  useEffect(() => {
    if (isMenuOpen) {
      lenisRef.current && lenisRef.current.stop()
      document.documentElement.classList.add('is-scroll-locked')
    } else {
      lenisRef.current && lenisRef.current.start()
      document.documentElement.classList.remove('is-scroll-locked')
    }
  }, [isMenuOpen])

  return (
    <MotionConfig reducedMotion={motionEnabled ? 'user' : 'always'}>
      <a className="skip-link" href="#hero" onClick={(event) => { event.preventDefault(); scrollToSection('hero') }}>
        Skip
      </a>

      <Navbar
        onNavigate={scrollToSection}
        onToggleMotion={toggleMotion}
        motionEnabled={motionEnabled}
        isMenuOpen={isMenuOpen}
        onOpenMenu={() => setMenuOpen(true)}
        onCloseMenu={() => setMenuOpen(false)}
      />

      <LapIndicator lap={activeLap} />

      {showPreloader ? (
        <Preloader
          brands={preloaderBrands}
          rootRef={preloaderRootRef}
          onSkip={finishPreloaderNow}
          onFinished={() => setShowPreloader(false)}
        />
      ) : null}

      <main id="main">
        <SceneSection
          id={heroSection.id}
          mediaId={heroSection.mediaId}
          side={heroSection.side}
          title={heroSection.title}
          headingLevel="h1"
          headingClassName="heading-display--hero"
          priority
        >
          <p className="lede scene__subtitle">{heroSection.subtitle}</p>
          {heroSection.opening.map((paragraph) => (
            <ReadingBlock key={paragraph} text={paragraph} focus={false} />
          ))}
        </SceneSection>

        <AboutProject />

        <SceneSection
          id={whyItalySection.id}
          mediaId={whyItalySection.mediaId}
          side={whyItalySection.side}
          title={whyItalySection.title}
        >
          {whyItalySection.paragraphs.map((paragraph) => (
            <ReadingBlock key={paragraph} text={paragraph} />
          ))}
        </SceneSection>

        <ChapterDivider variant="sweep" lap="LAP 01 / 03" name="Ferrari" size="medium" />

        <SceneSection
          id={ferrariSection.id}
          mediaId={ferrariSection.mediaId}
          side={ferrariSection.side}
          title={ferrariSection.title}
          eyebrow="LAP 01 / 03"
        >
          {ferrariSection.paragraphs.map((paragraph) => (
            <ReadingBlock key={paragraph} text={paragraph} />
          ))}
        </SceneSection>

        <SceneSection
          id={tifosiSection.id}
          mediaId={tifosiSection.mediaId}
          side={tifosiSection.side}
          title={tifosiSection.title}
          eyebrow="LAP 01 / 03"
        >
          {tifosiSection.paragraphsBeforeQuote.map((paragraph) => (
            <ReadingBlock key={paragraph} text={paragraph} />
          ))}
          <QuoteBlock text={tifosiSection.quote} />
          {tifosiSection.paragraphsAfterQuote.map((paragraph) => (
            <ReadingBlock key={paragraph} text={paragraph} />
          ))}
        </SceneSection>

        <ChapterDivider variant="racing" lap="LAP 02 / 03" name="Monza" size="tall" />

        <SceneSection
          id={monzaSection.id}
          mediaId={monzaSection.mediaId}
          side={monzaSection.side}
          title={monzaSection.title}
          eyebrow="LAP 02 / 03"
        >
          {monzaSection.paragraphs.map((paragraph) => (
            <ReadingBlock key={paragraph} text={paragraph} />
          ))}
        </SceneSection>

        <SceneSection
          id={monzaExperienceSection.id}
          mediaId={monzaExperienceSection.mediaId}
          side={monzaExperienceSection.side}
          title={monzaExperienceSection.title}
          eyebrow="LAP 02 / 03"
        >
          {monzaExperienceSection.paragraphs.map((paragraph) => (
            <ReadingBlock key={paragraph} text={paragraph} />
          ))}
        </SceneSection>

        <SceneSection
          id={monzaGrandPrixSection.id}
          mediaId={monzaGrandPrixSection.mediaId}
          side={monzaGrandPrixSection.side}
          title={monzaGrandPrixSection.title}
          eyebrow="LAP 02 / 03"
          beforeHeading={
            <p className="year-marker" aria-hidden="true">
              {monzaGrandPrixSection.yearMarker}
            </p>
          }
        >
          {monzaGrandPrixSection.paragraphs.map((paragraph) => (
            <ReadingBlock key={paragraph} text={paragraph} />
          ))}
        </SceneSection>

        <ChapterDivider variant="garage" lap="LAP 03 / 03" name="Ferrari Museum Maranello" size="tall" />

        <SceneSection
          id={museumSection.id}
          mediaId={museumSection.mediaId}
          side={museumSection.side}
          title={museumSection.title}
          eyebrow="LAP 03 / 03"
        >
          {museumSection.paragraphs.map((paragraph) => (
            <ReadingBlock key={paragraph} text={paragraph} />
          ))}
        </SceneSection>

        <SceneSection
          id={museumExpectSection.id}
          mediaId={museumExpectSection.mediaId}
          side={museumExpectSection.side}
          title={museumExpectSection.title}
          eyebrow="LAP 03 / 03"
        >
          <ReadingBlock text={museumExpectSection.intro} />
          <ReadingBlock text={museumExpectSection.lead} />
          <MuseumFeatureList items={museumExpectSection.items} />
          <ReadingBlock text={museumExpectSection.closing} />
        </SceneSection>

        <SceneSection
          id={motorValleySection.id}
          mediaId={motorValleySection.mediaId}
          side={motorValleySection.side}
          title={motorValleySection.title}
        >
          {motorValleySection.paragraphs.map((paragraph) => (
            <ReadingBlock key={paragraph} text={paragraph} />
          ))}
          <MotorValleyRow destinations={motorValleySection.destinations} />
        </SceneSection>

        <ChapterDivider variant="converge" size="short" items={outroSection.lapMarkers} />

        <SceneSection
          id={outroSection.id}
          mediaId={outroSection.mediaId}
          side={outroSection.side}
          title={outroSection.title}
        >
          {outroSection.paragraphs.map((paragraph) => (
            <ReadingBlock key={paragraph} text={paragraph} />
          ))}
          <p className="outro__closing">{outroSection.closingLine}</p>
        </SceneSection>

        <References />
      </main>
    </MotionConfig>
  )
}
