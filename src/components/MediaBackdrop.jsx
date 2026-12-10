import { getMediaById, getScrimStrength } from '../data/mediaManifest'
import { MediaFrame } from './MediaFrame'
import { MediaPlaceholder } from './MediaPlaceholder'
import { useEffect, useRef } from 'react'

// Latar satu halaman: VIDEO LAYER (full-screen background) + IMAGE LAYER + LABEL LAYER
// Video plays behind everything when videoSrc is set; image layer zooms; label sits on top of zoom.
// Scrim is separate layer for text readability.
export function MediaBackdrop({ mediaId, side = 'left', priority = false }) {
  const media = getMediaById(mediaId)
  const scrimStrength = getScrimStrength(mediaId)
  const hasPoster = Boolean(media && (media.posterSrc || media.src))
  const hasVideo = Boolean(media && media.type === 'video' && media.videoSrc)
  const videoRef = useRef(null)
  const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const play = () => video.play().catch(() => {})
    if (!prefersReduced && hasVideo) {
      video.muted = true
      video.loop = true
      video.playsInline = true
      video.preload = 'metadata'
      if (document.readyState === 'complete') play()
      else window.addEventListener('load', play, { once: true })
    }
    return () => {
      video.pause()
      video.src = ''
      window.removeEventListener('load', play)
    }
  }, [hasVideo, prefersReduced])

  return (
    <>
      {/* VIDEO LAYER - full-screen background, behind image layer */}
      {hasVideo && (
        <video
          ref={videoRef}
          className="page__video"
          poster={media.posterSrc || media.src || undefined}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        />
      )}

      {/* IMAGE LAYER - zooms, sits above video (or is the only layer if no video) */}
      <div className="page__media">
        <div className="page__image-layer">
          <MediaFrame
            mediaId={mediaId}
            layout="cover"
            priority={priority}
            withPlaceholder={hasPoster}
            className="page__media-inner"
          />
        </div>

        {!hasPoster ? (
          <div className="page__media-label">
            <MediaPlaceholder media={media} layout="cover" />
          </div>
        ) : null}
      </div>

      {/* SCRIM - text readability overlay */}
      <div
        className={`page__scrim page__scrim--${side} ${
          scrimStrength === 'strong' ? 'page__scrim--strong' : ''
        }`.trim()}
        aria-hidden="true"
      />
    </>
  )
}
