// Referensi destinasi alternatif di Motor Valley (§8.5 nomor 8, T4).
// Semua nama dan kota di sini sudah disebut di naskah §5 SECTION 10.
export function MotorValleyRow({ destinations }) {
  return (
    <ul className="motor-valley-list" data-motor-valley-list>
      {destinations.map((destination) => (
        <li className="motor-valley-item" key={destination.name}>
          <span className="motor-valley-item__name">{destination.name}</span>
          <span className="motor-valley-item__place">{destination.place}</span>
        </li>
      ))}
    </ul>
  )
}
