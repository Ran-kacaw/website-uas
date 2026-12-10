import { useState } from 'react'
import {
  academicTop,
  faculty,
  groupName,
  members,
  studyProgram,
  university,
} from '../data/aboutProject'
import {
  aiTools,
  aiToolsLabel,
  languageTools,
  languageToolsLabel,
  libraryTools,
  libraryToolsLabel,
} from '../data/toolsAndLogos'

// Logo resmi dari public/logos/. Kalau filenya belum ada, tampil chip berlabel
// "LOGO · NAMA" supaya bagian ini tetap bekerja tanpa gambar rusak (§5A, §12).
function LogoMark({ name, src }) {
  const [hasFailed, setHasFailed] = useState(false)

  return (
    <li className="flex min-h-11 items-center gap-2.5 border border-ink/25 px-3 py-2">
      {hasFailed ? (
        <span className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink/70">
          LOGO · {name}
        </span>
      ) : (
        <>
          <img
            className="h-[18px] w-auto object-contain"
            src={src}
            alt={name}
            onError={() => setHasFailed(true)}
            loading="lazy"
            decoding="async"
          />
          <span
            aria-hidden="true"
            className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink/70"
          >
            {name}
          </span>
        </>
      )}
    </li>
  )
}

// Satu kotak berbingkai berisi label kecil di atas dan daftar chip logo di bawahnya.
function ToolBox({ label, tools, className = '' }) {
  return (
    <div className={`border border-ink/25 bg-paper/50 p-4 ${className}`.trim()}>
      <p className="label">{label}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {tools.map((tool) => (
          <LogoMark key={tool.name} name={tool.name} src={tool.src} />
        ))}
      </ul>
    </div>
  )
}

// SECTION 01B: hanya data dan label fungsional. Tanpa judul, subjudul, atau paragraf.
// Susunan bingkai: data akademik di tepi (atas/kiri/kanan/bawah), anggota di tengah,
// lalu satu bingkai kedua khusus tiga kotak tools.
// Kemunculannya diurus transisi antar halaman (createSectionTransitions), bukan animasi kartu.
export function AboutProject() {
  return (
    <section id="about" className="paper-section about" aria-label="Identitas proyek">
      {/* Bingkai pertama — data akademik mengelilingi daftar anggota */}
      <div className="border border-ink/35 bg-paper-deep/45">
        {/* Tepi atas */}
        <div className="grid grid-cols-2 divide-x divide-ink/20 border-b border-ink/25 sm:grid-cols-4">
          {academicTop.map((row) => (
            <div key={row.label} className="px-4 py-3.5">
              <span className="label">{row.label}</span>
              <p className="mt-1 font-display text-[0.9375rem] font-semibold leading-tight">
                {row.value}
              </p>
            </div>
          ))}
        </div>

        {/* Tengah — tepi kiri, daftar anggota, tepi kanan */}
        <div className="about__middle flex items-stretch">
          <div className="about-edge border-r border-ink/25">
            <span className="label">Fakultas</span>
            <span className="about-edge__value">{faculty}</span>
          </div>

          <div className="min-w-0 flex-1 px-4 py-6 sm:px-7 sm:py-8">
            <p className="label">{groupName}</p>
            <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
              {members.map((member) => (
                <li key={member.npm} className="border border-ink/25 bg-paper/70 px-3.5 py-3">
                  <p className="font-display text-[0.9375rem] font-semibold leading-tight">
                    {member.name}
                  </p>
                  <p className="mt-1.5 font-mono text-[0.6875rem] tracking-[0.08em] tabular-nums text-ink/65">
                    {member.npm}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-edge about-edge--right border-l border-ink/25">
            <span className="label">Program Studi</span>
            <span className="about-edge__value">{studyProgram}</span>
          </div>
        </div>

        {/* Tepi bawah */}
        <div className="border-t border-ink/25 px-4 py-3.5">
          <span className="label">Universitas</span>
          <p className="mt-1 font-display text-[0.9375rem] font-semibold leading-tight">
            {university}
          </p>
        </div>
      </div>

      {/* Bingkai kedua — tiga kotak tools */}
      <div
        className="mt-4 grid grid-cols-1 gap-3 border border-ink/35 bg-paper-deep/45 p-3 md:grid-cols-2"
      >
        <ToolBox label={languageToolsLabel} tools={languageTools} className="md:col-span-2" />
        <ToolBox label={libraryToolsLabel} tools={libraryTools} />
        <ToolBox label={aiToolsLabel} tools={aiTools} />
      </div>
    </section>
  )
}
