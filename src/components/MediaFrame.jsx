import { useEffect, useRef } from 'react'
import { getMediaById } from '../data/mediaManifest'
import { MediaPlaceholder } from './MediaPlaceholder'

// Satu-satunya tempat media dirender: foto, video latar, atau kotak placeholder.
// Video hanya dipasang kalau `videoSrc` sudah diisi, jadi menambah aset nanti
// tidak mengubah struktur halaman sama sekali.
function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function MediaFrame({ mediaId, layout = 'card', priority = false, className = '', withPlaceholder = true }) {
  const media = getMediaById(mediaId)
  const videoRef = useRef(null)
  const isVideo = Boolean(media && media.type === 'video' && media.videoSrc)

  // Video latar harus benar-benar senyap: atribut `muted` saja tidak cukup karena
  // properti elemen bisa kembali ke nilai file. Jadi dikunci lewat ref, dan dikunci
  // ulang setiap kali metadata dimuat atau video mulai diputar.
  useEffect(() => {
    const element = videoRef.current
    if (!element) return undefined
    const silence = () => {
      element.muted = true
      element.defaultMuted = true
      element.volume = 0
    }
    silence()
    const events = ['loadedmetadata', 'canplay', 'play', 'volumechange']
    events.forEach((name) => element.addEventListener(name, silence))

    // Video yang keluar layar dihentikan supaya tidak memutar frame tak terlihat.
    let observer = null
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry) return
          if (entry.isIntersecting) {
            silence()
            const playing = element.play()
            if (playing && playing.catch) playing.catch(() => {})
          } else {
            element.pause()
          }
        },
        { rootMargin: '10% 0px' }
      )
      observer.observe(element)
    }

    return () => {
      events.forEach((name) => element.removeEventListener(name, silence))
      if (observer) observer.disconnect()
    }
  }, [isVideo, media && media.videoSrc])

  if (!media) return null

  const posterSource = media.posterSrc || media.src

  return (
    <div className={className}>
      {posterSource ? (
        <img
          src={posterSource}
          alt={media.description}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
        />
      ) : withPlaceholder && !isVideo ? (
        <MediaPlaceholder media={media} layout={layout} />
      ) : null}

      {isVideo ? (
        <video
          ref={videoRef}
          src={media.videoSrc}
          poster={posterSource || undefined}
          muted
          loop
          playsInline
          disablePictureInPicture
          controls={false}
          preload="auto"
          autoPlay={!prefersReducedMotion()}
          aria-hidden="true"
          tabIndex={-1}
        />
      ) : null}
    </div>
  )
}
