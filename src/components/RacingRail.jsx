// Garis balap tipis di gutter kiri layar. Panjangnya mengikuti scroll dari halaman 2
// sampai halaman terakhir (src/animations/revealRacingRail.js).
export function RacingRail() {
  return (
    <div className="racing-rail" data-racing-rail aria-hidden="true">
      <span className="racing-rail__line" data-racing-line />
    </div>
  )
}
