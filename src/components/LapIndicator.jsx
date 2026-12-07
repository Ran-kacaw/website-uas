// Indikator LAP (§9): angka LAP, garis progres rambut, dan nama lap.
// Muncul mulai SECTION 03 dan hilang di akhir SECTION 09; di mobile tinggal angka + garis.
export function LapIndicator({ lap }) {
  return (
    <div className="lap-indicator" data-lap-indicator aria-hidden="true">
      <span className="lap-indicator__count">LAP {lap.count} / 03</span>
      <span className="lap-indicator__track">
        <span className="lap-indicator__fill" />
      </span>
      <span className="lap-indicator__name">{lap.name}</span>
    </div>
  )
}
