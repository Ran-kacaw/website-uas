import { getMediaById } from '../data/mediaManifest'
import { MediaPlaceholder } from './MediaPlaceholder'

// Latar foto satu scene: satu-satunya gambar di bagian itu (§10 aturan scene).
// Selama manifest belum punya `src`, isinya kotak placeholder berlabel.
export function MediaBackdrop({ mediaId, priority = false }) {
  const media = getMediaById(mediaId)
  if (!media) return null

  return (
    <div className="scene__media">
      <div className="scene__image-layer">
        {media.src ? (
          <img
            src={media.src}
            alt={media.description}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
          />
        ) : (
          <MediaPlaceholder media={media} layout="cover" />
        )}
      </div>
    </div>
  )
}
