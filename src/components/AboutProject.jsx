import { useState } from 'react'
import { academicRows, members } from '../data/aboutProject'
import { aiTools, aiToolsLabel, preloaderBrands, technologyLabel, technologyTools } from '../data/toolsAndLogos'

// Logo resmi dari public/logos/. Kalau filenya belum ada, tampil chip berlabel
// "LOGO · NAMA" supaya bagian ini tetap bekerja tanpa gambar rusak (§5A, §12).
function LogoMark({ name, src }) {
  const [hasFailed, setHasFailed] = useState(false)

  if (hasFailed) {
    return (
      <li className="logo-chip">
        <span>LOGO · {name}</span>
      </li>
    )
  }

  return (
    <li className="logo-chip">
      <img src={src} alt={name} onError={() => setHasFailed(true)} loading="lazy" decoding="async" />
      <span aria-hidden="true">{name}</span>
    </li>
  )
}

// SECTION 01B: hanya data dan label fungsional. Tanpa judul, subjudul, atau paragraf.
// Ini satu-satunya tempat identitas proyek muncul (§4 nomor 15).
export function AboutProject() {
  return (
    <section id="about" className="paper-section about" aria-label="Identitas proyek">
      <div className="about__grid">
        <div>
          <dl className="about__rows">
            {academicRows.map((row) => (
              <div key={row.label} style={{ display: 'contents' }}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>

          <table className="about__members">
            <thead>
              <tr>
                <th scope="col">Nama</th>
                <th scope="col">NPM</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.npm}>
                  <td>{member.name}</td>
                  <td>{member.npm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="about__logos">
          <div className="about__logo-group">
            <p className="label">{technologyLabel}</p>
            <ul className="about__logo-list">
              {technologyTools.map((tool) => (
                <LogoMark key={tool.name} name={tool.name} src={tool.src} />
              ))}
            </ul>
          </div>

          <div className="about__logo-group">
            <p className="label">{aiToolsLabel}</p>
            <ul className="about__logo-list">
              {aiTools.map((tool) => (
                <LogoMark key={tool.name} name={tool.name} src={tool.src} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export { preloaderBrands }
