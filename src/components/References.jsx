import { references } from '../data/content'

// Referensi di dasar halaman (§13). Halaman berakhir di sini, tanpa kredit atau identitas.
export function References() {
  return (
    <section id="references" className="paper-section references" aria-label="Referensi">
      <p className="label" style={{ marginBottom: 10 }}>
        Referensi
      </p>
      <p className="lede" style={{ color: 'rgba(20,17,14,0.78)', maxWidth: '58ch' }}>
        {references.intro}
      </p>

      <ol className="references__list">
        {references.items.map((item) => (
          <li className="references__item" key={item.url}>
            <div>
              <a className="references__link" href={item.url} target="_blank" rel="noreferrer noopener">
                {item.label}
              </a>
              <span className="references__url">{item.url}</span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
