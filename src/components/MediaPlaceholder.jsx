// Kotak placeholder untuk media yang belum ada file aslinya (§12).
// Labelnya terlihat di layar dan memuat ID yang dipakai saat menukar foto nanti.
export function MediaPlaceholder({ media, layout = 'cover' }) {
  if (!media) return null

  const typeLabel = media.type === 'video' ? 'VIDEO' : 'FOTO'
  const text = `PLACEHOLDER · ${media.id} · ${typeLabel} · ${media.aspectRatio} · ${media.description}`

  return (
    <div
      className={`media-placeholder media-placeholder--${layout}`}
      role="img"
      aria-label={`Placeholder: ${media.description}`}
    >
      <span className="media-placeholder__tag">{text}</span>
    </div>
  )
}
