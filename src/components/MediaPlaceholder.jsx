// Kotak placeholder untuk media yang belum ada file aslinya.
// Labelnya terlihat di layar dan memuat ID yang dipakai saat menukar aset nanti.
export function MediaPlaceholder({ media, layout = 'card' }) {
  if (!media) return null

  const typeLabel = media.type === 'video' ? 'VIDEO' : 'FOTO'
  const firstLine = `PLACEHOLDER · ${media.id} · ${typeLabel} · ${media.aspectRatio}`
  const detail =
    media.type === 'video'
      ? `${media.description} · video: ${media.recommendedVideoFileName}`
      : media.description

  return (
    <div
      className={`media-placeholder media-placeholder--${layout}`}
      role="img"
      aria-label={`Placeholder: ${media.description}`}
    >
      <span className="media-placeholder__tag">
        {firstLine}
        <br />
        {detail}
      </span>
    </div>
  )
}
