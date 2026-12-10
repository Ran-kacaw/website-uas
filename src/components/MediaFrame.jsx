import { getMediaById } from '../data/mediaManifest'
import { MediaPlaceholder } from './MediaPlaceholder'

// Satu-satunya tempat foto dirender: gambar atau kotak placeholder.
// Video sudah dipindah ke MediaBackdrop sebagai layer terpisah.
export function MediaFrame({ mediaId, layout = 'card', priority = false, className = '', withPlaceholder = true }) {
  const media = getMediaById(mediaId)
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
      ) : withPlaceholder ? (
        <MediaPlaceholder media={media} layout={layout} />
      ) : null}
    </div>
  )
}
