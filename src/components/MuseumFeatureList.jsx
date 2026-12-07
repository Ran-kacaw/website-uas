import { renderRichText } from '../lib/renderRichText'

// Empat fitur museum sebagai daftar bernomor 01/04 sampai 04/04 (§8.5 nomor 7).
// Satu gambar latar untuk seluruh scene; yang bergerak hanya urutan teksnya.
export function MuseumFeatureList({ items }) {
  return (
    <div className="museum-items" data-museum-list>
      {items.map((item, index) => (
        <article className="museum-item" key={item.title}>
          <span className="label museum-item__index">
            {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <h3 className="museum-item__title">{item.title}</h3>
          <p className="body-text" data-reading-block>
            {renderRichText(item.body)}
          </p>
        </article>
      ))}
    </div>
  )
}
