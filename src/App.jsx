import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'motion/react'

import { Preloader, createHeroReadyPromise } from './components/Preloader'
import { PageIndicator } from './components/PageIndicator'
import { PageScene } from './components/PageScene'
import { Card } from './components/Card'
import { ReadingBlock } from './components/ReadingBlock'
import { AboutProject } from './components/AboutProject'
import { MediaFrame } from './components/MediaFrame'
import {
  CarSilhouette,
  FlagRibbon,
  GpTicket,
  MonzaTrack,
  MotorValleyMap,
  RaceNumber,
  RacingLine,
  Speedometer,
} from './components/stickers/Stickers'

import { createSmoothScroll } from './lib/createSmoothScroll'
import { useMotionEnabled } from './hooks/useMotionEnabled'
import { startPageAnimations } from './animations/startPageAnimations'
import { playFlagPreloaderTimeline } from './animations/playFlagPreloaderTimeline'

import { preloaderBrands } from './data/toolsAndLogos'
import {
  p01Opening,
  p03Tourism,
  p04Heritage,
  p05GrandPrix,
  p06Monza,
  p07MonzaTour,
  p08Museum,
  p09Brands,
  p10Outro,
} from './data/content'

// Layar pembuka hanya tampil sekali per sesi browser.
function readPreloaderSessionFlag() {
  try {
    return sessionStorage.getItem('italia-preloader-seen') === '1'
  } catch (error) {
    return false
  }
}

function markPreloaderAsSeen() {
  try {
    sessionStorage.setItem('italia-preloader-seen', '1')
  } catch (error) {
    /* storage bisa tidak tersedia; abaikan */
  }
}

const initialPage = { number: '01', surface: 'dark' }

// Kerangka kecil untuk menempatkan stiker dekoratif pada posisi tertentu.
// Meneruskan data attributes untuk animateStickers: float, draw, flag, needle.
function Sticker({ children, top, left, right, bottom, size = 'lg', tone = '', float = false, drawId, flag = false, needle = false }) {
  const props = {
    className: `sticker sticker--${size} ${tone}`.trim(),
    style: { top, left, right, bottom },
    'data-sticker-float': float ? '' : undefined,
    'data-sticker-draw': drawId,
    'data-sticker-flag': flag ? '' : undefined,
    'data-meter-needle': needle ? '' : undefined,
    ariaHidden: true,
  }
  // Filter undefined
  const cleanProps = Object.fromEntries(Object.entries(props).filter(([_, v]) => v !== undefined))
  // aria-hidden must be kebab-case for DOM
  if (cleanProps.ariaHidden !== undefined) {
    cleanProps['aria-hidden'] = cleanProps.ariaHidden
    delete cleanProps.ariaHidden
  }
  return <div {...cleanProps}>{children}</div>
}

export default function App() {
  const { motionEnabled } = useMotionEnabled()
  const [activePage, setActivePage] = useState(initialPage)
  const [showPreloader, setShowPreloader] = useState(
    () => motionEnabled && !readPreloaderSessionFlag()
  )

  const lenisRef = useRef(null)
  const preloaderRootRef = useRef(null)
  const preloaderTimelineRef = useRef(null)
  const indicatorFillRef = useRef(null)

  useEffect(() => {
    if (!motionEnabled) return undefined

    const { lenis, destroy } = createSmoothScroll()
    lenisRef.current = lenis

    return () => {
      destroy()
      lenisRef.current = null
    }
  }, [motionEnabled])

  useEffect(() => {
    if (!showPreloader) return undefined

    document.documentElement.classList.add('is-scroll-locked')
    if (lenisRef.current) lenisRef.current.stop()

    return () => {
      document.documentElement.classList.remove('is-scroll-locked')
      if (lenisRef.current) lenisRef.current.start()
    }
  }, [showPreloader])

  // Semua animasi dimulai setelah preloader selesai.
  useEffect(() => {
    if (!motionEnabled || showPreloader) return undefined

    const cleanup = startPageAnimations({
      root: document,
      onPageChange: setActivePage,
      pageFillElement: indicatorFillRef.current,
    })

    return cleanup
  }, [motionEnabled, showPreloader])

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

  return (
    <MotionConfig reducedMotion={motionEnabled ? 'user' : 'always'}>
      <PageIndicator
        number={activePage.number}
        surface={activePage.surface}
        fillRef={indicatorFillRef}
      />

      {showPreloader ? (
        <Preloader
          brands={preloaderBrands}
          rootRef={preloaderRootRef}
          onSkip={finishPreloaderNow}
          onFinished={() => setShowPreloader(false)}
        />
      ) : null}

      <main id="main">
        {/* HALAMAN 01 — hanya judul dan latar Italia, tanpa elemen tambahan */}
        <PageScene
          id={p01Opening.id}
          number={p01Opening.number}
          title={p01Opening.title}
          mediaId={p01Opening.mediaId}
          opening
          priority
        />

        {/* HALAMAN 02 — Tentang Kami, komponen lama dipakai apa adanya */}
        <div data-page data-page-number="02" data-surface="light">
          <AboutProject />
        </div>

        {/* HALAMAN 03 — Pariwisata dan Mengapa Italia (editorial kertas) */}
        <section
          id={p03Tourism.id}
          className="editorial on-paper"
          data-page
          data-page-number={p03Tourism.number}
          data-surface="light"
          aria-labelledby="pariwisata-title"
        >
          <Sticker top="4%" right="4%" size="lg" tone="sticker--ink" float flag drawId="flag-ribbon">
            <FlagRibbon />
          </Sticker>

          <div className="ed-grid editorial__head">
            <div className="g-1-7">
              <div className="rule-double" aria-hidden="true">
                <span />
                <span />
              </div>
              <h2 id="pariwisata-title" className="display display--page">
                {p03Tourism.title}
              </h2>
            </div>
          </div>

          <div className="ed-grid">
            <div className="g-1-6 stack">
              {p03Tourism.paragraphs.map((paragraph) => (
                <ReadingBlock key={paragraph} text={paragraph} />
              ))}
            </div>

            <div className="g-8-12">
              <div className="card card--paper card--cinema" data-reveal-card>
                <div className="card__media">
                  <MediaFrame mediaId="P03-TOURISM-MAIN" layout="card" className="h-full w-full" />
                </div>
              </div>
            </div>
          </div>

          <div className="ed-grid editorial__section">
            <div className="g-1-6 stack">
              <h3
                className="display display--page"
                style={{ fontSize: 'clamp(1.4rem, 2.2vw, 2.1rem)' }}
              >
                {p03Tourism.subsection.title}
              </h3>
              {p03Tourism.subsection.paragraphs.map((paragraph) => (
                <ReadingBlock key={paragraph} text={paragraph} />
              ))}
            </div>

            <div className="g-8-12" style={{ display: 'grid', gap: 18 }}>
              {p03Tourism.destinationCards.map((destination, index) => (
                <div
                  key={destination.mediaId}
                  style={{ width: index === 1 ? '78%' : '100%', marginLeft: index === 1 ? 'auto' : 0 }}
                >
                  <Card
                    mediaId={destination.mediaId}
                    caption={destination.caption}
                    tone="paper"
                    ratio="land"
                    variant="plain"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="ed-grid editorial__section">
            <div className="g-1-6 stack">
              {p03Tourism.transition.paragraphs.map((paragraph) => (
                <ReadingBlock key={paragraph} text={paragraph} />
              ))}
            </div>
            <div className="g-7-12" style={{ alignSelf: 'end' }}>
              <div className="rule-accent" aria-hidden="true" />
              <p className="display display--closing">{p03Tourism.transition.closing}</p>
            </div>
          </div>
        </section>

        {/* HALAMAN 04 — Warisan dan kecepatan (video latar + kartu mengambang) */}
        <PageScene
          id={p04Heritage.id}
          number={p04Heritage.number}
          title={p04Heritage.title}
          mediaId={p04Heritage.mediaId}
          side="left"
          cards={
            <>
              <Card
                mediaId={p04Heritage.cardMediaIds[0]}
                ratio="tall"
                variant="plain"
                caption="Maranello"
                style={{ top: '8vh', right: '3vw' }}
              />
              <Card
                mediaId={p04Heritage.cardMediaIds[1]}
                ratio="land"
                variant="wide"
                caption="Motor Valley"
                style={{ top: '62vh', right: '18vw', transform: 'rotate(-2deg)' }}
              />
              <Card
                mediaId="P04-CARD-PADDOCK"
                ratio="tall"
                variant="plain"
                caption="Paddock"
                style={{ top: '35vh', left: '4vw', transform: 'rotate(1.5deg)' }}
              />
            </>
          }
        >
          {p04Heritage.subsections.map((subsection) => (
            <div key={subsection.title} style={{ marginTop: 44 }}>
              <h3 className="display display--sub" style={{ marginBottom: 14 }}>
                {subsection.title}
              </h3>
              {subsection.paragraphs.map((paragraph) => (
                <ReadingBlock key={paragraph} text={paragraph} />
              ))}
              {subsection.closing ? (
                <p className="display display--closing" style={{ marginTop: 26 }}>
                  {subsection.closing}
                </p>
              ) : null}
            </div>
          ))}

          <Sticker top="7%" right="27%" size="lg" tone="sticker--accent" needle>
            <Speedometer />
          </Sticker>
          <Sticker bottom="5%" right="38%" size="xl" tone="" drawId="racing-line">
            <RacingLine />
          </Sticker>
        </PageScene>

        {/* HALAMAN 05 — Grand Prix dan Tifosi */}
        <PageScene
          id={p05GrandPrix.id}
          number={p05GrandPrix.number}
          title={p05GrandPrix.title}
          mediaId={p05GrandPrix.mediaId}
          side="right"
          cards={
            <Card
              mediaId={p05GrandPrix.funFact.mediaId}
              label={p05GrandPrix.funFact.label}
              title={p05GrandPrix.funFact.title}
              text={p05GrandPrix.funFact.text}
              ratio="tall"
              style={{ top: '16vh', left: '6vw' }}
            />
          }
        >
          {p05GrandPrix.paragraphs.map((paragraph) => (
            <ReadingBlock key={paragraph} text={paragraph} />
          ))}

          <Sticker bottom="9%" left="7%" size="md" tone="sticker--accent" float drawId="gp-ticket">
            <GpTicket />
          </Sticker>
        </PageScene>

        {/* HALAMAN 06 — Monza */}
        <PageScene
          id={p06Monza.id}
          number={p06Monza.number}
          title={p06Monza.title}
          mediaId={p06Monza.mediaId}
          side="left"
          cards={
            <>
              <Card
                mediaId={p06Monza.funFacts[0].mediaId}
                label="FUN FACT"
                title={p06Monza.funFacts[0].title}
                text={p06Monza.funFacts[0].text}
                ratio="land"
                style={{ top: '8vh', right: '4vw' }}
              />
              <Card
                mediaId={p06Monza.funFacts[1].mediaId}
                label="FUN FACT"
                title={p06Monza.funFacts[1].title}
                text={p06Monza.funFacts[1].text}
                ratio="land"
                style={{ top: '52vh', right: '13vw' }}
              />
            </>
          }
        >
          {p06Monza.paragraphs.map((paragraph) => (
            <ReadingBlock key={paragraph} text={paragraph} />
          ))}

          <div className="note-card" style={{ marginTop: 26 }} data-reveal-card>
            <p>{p06Monza.imolaNote}</p>
          </div>

          <Sticker bottom="3%" right="31%" size="xl" tone="sticker--accent" drawId="monza-track">
            <MonzaTrack />
          </Sticker>
        </PageScene>

        {/* HALAMAN 07 — Tur Monza (editorial kertas) */}
        <section
          id={p07MonzaTour.id}
          className="editorial on-paper"
          data-page
          data-page-number={p07MonzaTour.number}
          data-surface="light"
          aria-labelledby="monza-tour-title"
        >
          <div className="ed-grid editorial__head">
            <div className="g-1-6">
              <div className="rule-double" aria-hidden="true">
                <span />
                <span />
              </div>
              <h2 id="monza-tour-title" className="display display--page">
                {p07MonzaTour.title}
              </h2>
            </div>
            <div className="g-8-12" style={{ alignSelf: 'end' }}>
              <div className="card card--paper card--cinema" data-reveal-card>
                <div className="card__media">
                  <MediaFrame mediaId={p07MonzaTour.mediaId} layout="card" className="h-full w-full" />
                </div>
              </div>
            </div>
          </div>

          <div className="ed-grid">
            <div className="g-1-6 stack">
              {p07MonzaTour.paragraphs.slice(0, 2).map((paragraph) => (
                <ReadingBlock key={paragraph} text={paragraph} />
              ))}
            </div>
            <div className="g-7-12 stack">
              {p07MonzaTour.paragraphs.slice(2).map((paragraph) => (
                <ReadingBlock key={paragraph} text={paragraph} />
              ))}
            </div>
          </div>

          <div className="facility-grid">
            {p07MonzaTour.facilityCards.map((facility) => (
              <Card
                key={facility.mediaId}
                mediaId={facility.mediaId}
                caption={facility.label}
                tone="paper"
                ratio="land"
                variant="plain"
              />
            ))}
          </div>

          <div className="ed-grid editorial__section">
            <div className="g-2-8">
              <div className="card card--paper card--cinema" data-reveal-card>
                <div className="card__media">
                  <MediaFrame
                    mediaId={p07MonzaTour.trackTourMediaId}
                    layout="card"
                    className="h-full w-full"
                  />
                </div>
              </div>
            </div>
          </div>

          <Sticker top="3%" right="2%" size="md" tone="sticker--ink" float needle>
            <Speedometer />
          </Sticker>
        </section>

        {/* HALAMAN 08 — Museum */}
        <PageScene
          id={p08Museum.id}
          number={p08Museum.number}
          title={p08Museum.title}
          mediaId={p08Museum.mediaId}
          side="left"
          after={
            <div className="page__gallery">
              {p08Museum.galleryMediaIds.map((mediaId) => (
                <div className="card" key={mediaId} data-reveal-card>
                  <div className="card__media" style={{ aspectRatio: '4 / 5' }}>
                    <MediaFrame mediaId={mediaId} layout="card" className="h-full w-full" />
                  </div>
                </div>
              ))}
            </div>
          }
        >
          {p08Museum.paragraphs.map((paragraph) => (
            <ReadingBlock key={paragraph} text={paragraph} />
          ))}
          <p className="display display--closing" style={{ marginTop: 28 }}>
            {p08Museum.closing}
          </p>
        </PageScene>

        {/* HALAMAN 09 — Merek lain */}
        <section
          id={p09Brands.id}
          className="editorial on-paper"
          data-page
          data-page-number={p09Brands.number}
          data-surface="light"
          aria-labelledby="merek-title"
        >
          <div className="ed-grid editorial__head">
            <div className="g-1-7">
              <div className="rule-double" aria-hidden="true">
                <span />
                <span />
              </div>
              <h2 id="merek-title" className="display display--page">
                {p09Brands.title}
              </h2>
              <p className="lede" style={{ marginTop: 18 }}>
                {p09Brands.intro}
              </p>
            </div>
          </div>

          <div className="ed-grid">
            <div className="g-1-7">
              <Card
                mediaId={p09Brands.cards[0].mediaId}
                title={p09Brands.cards[0].title}
                text={p09Brands.cards[0].text}
                tone="paper"
                ratio="land"
                variant="plain"
              />
            </div>
            <div className="g-8-12 stack">
              {p09Brands.cards.slice(1).map((card) => (
                <Card
                  key={card.mediaId}
                  mediaId={card.mediaId}
                  title={card.title}
                  text={card.text}
                  tone="paper"
                  ratio="land"
                  variant="plain"
                />
              ))}
            </div>
          </div>

          <div className="ed-grid editorial__section">
            <div className="g-6-12">
              <p className="body-text">{p09Brands.closing}</p>
            </div>
          </div>

          <Sticker bottom="3%" left="1%" size="xl" tone="sticker--ink" drawId="motor-valley-map">
            <MotorValleyMap />
          </Sticker>
        </section>

        {/* HALAMAN 10 — Penutup */}
        <PageScene
          id={p10Outro.id}
          number={p10Outro.number}
          title={p10Outro.title}
          mediaId={p10Outro.mediaId}
          side="left"
        >
          {p10Outro.paragraphs.map((paragraph) => (
            <ReadingBlock key={paragraph} text={paragraph} />
          ))}
          <p className="display display--closing" style={{ marginTop: 30 }}>
            {p10Outro.closing}
          </p>

          <Sticker bottom="5%" right="3%" size="xl" tone="" drawId="car-silhouette">
            <CarSilhouette />
          </Sticker>
          <Sticker bottom="15%" right="33%" size="md" tone="sticker--accent" float needle>
            <RaceNumber value="1" />
          </Sticker>
        </PageScene>
      </main>
    </MotionConfig>
  )
}
