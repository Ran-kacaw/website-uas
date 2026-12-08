// Indikator nomor halaman: HALAMAN 01 / 10, ikut posisi scroll.
// Angka berganti dengan animasi CSS supaya tetap berjalan walau JS sedang sibuk.
export function PageIndicator({ number, total = 10, surface = 'dark', fillRef }) {
  return (
    <p className="page-indicator" data-page-indicator data-surface={surface}>
      <span className="page-indicator__bar" aria-hidden="true">
        <span className="page-indicator__fill" ref={fillRef} />
      </span>

      <span>Halaman</span>

      <span className="page-indicator__digits" aria-hidden="true">
        <span className="page-indicator__num" key={number}>
          {number}
        </span>
      </span>

      <span aria-hidden="true">/ {String(total).padStart(2, '0')}</span>
    </p>
  )
}
