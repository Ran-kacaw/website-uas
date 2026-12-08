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
  if (!media) return null

  const isVideo = media.type === 'video'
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
      ) : withPlaceholder ? (
        <MediaPlaceholder media={media} layout={layout} />
      ) : null}

      {/* TODO: VIDEO BACKGROUND — REPLACE WITH FINAL VIDEO ASSET */}
      {isVideo && media.videoSrc ? (
        <video
          src={media.videoSrc}
          poster={posterSource || undefined}
          muted
          loop
          playsInline
          preload="metadata"
          autoPlay={!prefersReducedMotion()}
          aria-hidden="true"
          tabIndex={-1}
        />
      ) : null}
    </div>
  )
}
