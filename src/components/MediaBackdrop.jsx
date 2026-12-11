import { getMediaById, getScrimStrength } from '../data/mediaManifest'
import { MediaFrame } from './MediaFrame'
import { MediaPlaceholder } from './MediaPlaceholder'

// Opasitas lapisan gelap seragam di atas foto/video latar. Nilai per entri boleh
// diisi di mediaManifest (0.3-0.5); kalau tidak ada, dipakai 0.4.
const DEFAULT_OVERLAY_OPACITY = 0.4

// Latar satu halaman: foto penuh layar, video penuh layar, atau placeholder.
// Lapisan dalam yang dianimasikan (zoom / parallax); pembungkus sticky tidak disentuh.
// Label placeholder diletakkan DI LUAR lapisan zoom supaya tidak ikut tergeser keluar layar.
// Urutan lapisan dari bawah: media -> lapisan gelap seragam -> scrim arah teks.
export function MediaBackdrop({ mediaId, side = 'left', priority = false }) {
  const media = getMediaById(mediaId)
  const scrimStrength = getScrimStrength(mediaId)
  const hasSource = Boolean(media && (media.posterSrc || media.src || media.videoSrc))
  const overlayOpacity =
    media && typeof media.overlayOpacity === 'number' ? media.overlayOpacity : DEFAULT_OVERLAY_OPACITY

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

        {hasSource ? (
          <div
            className="page__overlay"
            style={{ opacity: overlayOpacity }}
            aria-hidden="true"
            data-backdrop-overlay
          />
        ) : null}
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
