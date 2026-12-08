import { getMediaById, getScrimStrength } from '../data/mediaManifest'
import { MediaFrame } from './MediaFrame'
import { MediaPlaceholder } from './MediaPlaceholder'

// Latar satu halaman: foto penuh layar, video penuh layar, atau placeholder.
// Lapisan dalam yang dianimasikan (zoom / parallax); pembungkus sticky tidak disentuh.
// Label placeholder diletakkan DI LUAR lapisan zoom supaya tidak ikut tergeser keluar layar.
export function MediaBackdrop({ mediaId, side = 'left', priority = false }) {
  const media = getMediaById(mediaId)
  const scrimStrength = getScrimStrength(mediaId)
  const hasSource = Boolean(media && (media.posterSrc || media.src))

  return (
    <>
      <div className="page__media">
        <div className="page__image-layer">
          <MediaFrame
            mediaId={mediaId}
            layout="cover"
            priority={priority}
            withPlaceholder={hasSource}
            className="page__media-inner"
          />
        </div>
      </div>

      {!hasSource ? (
        <div className="page__media-label">
          <MediaPlaceholder media={media} layout="cover" />
        </div>
      ) : null}

      <div
        className={`page__scrim page__scrim--${side} ${
          scrimStrength === 'strong' ? 'page__scrim--strong' : ''
        }`.trim()}
        aria-hidden="true"
      />
    </>
  )
}
