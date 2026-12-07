// Satu sumber data untuk semua media. Selama `src` kosong, halaman menampilkan kotak
// placeholder berlabel. Untuk memasang foto asli: taruh file di public/media/,
// lalu isi `src` di entri yang sesuai. Tidak ada bagian lain yang perlu diubah.
//
// Catatan: SECTION 09 memakai SATU gambar untuk seluruh scene
// (MUSEUM_ITEMS_SWAP_BACKGROUND = false), jadi empat ID per item digabung menjadi satu.

export const mediaManifest = [
  {
    id: 'S01-HERO-MAIN',
    section: 'SECTION 01',
    type: 'photo',
    aspectRatio: '16:9',
    recommendedFileName: 's01-hero-main.jpg',
    description: 'Foto Ferrari atau suasana motorsport Italia',
    src: '',
    scrimStrength: 'normal',
  },
  {
    id: 'S02-WHY-ITALY',
    section: 'SECTION 02',
    type: 'photo',
    aspectRatio: '16:9',
    recommendedFileName: 's02-why-italy.jpg',
    description: 'Lanskap Motor Valley atau suasana otomotif Italia',
    src: '',
    scrimStrength: 'normal',
  },
  {
    id: 'S03-FERRARI-CARS',
    section: 'SECTION 03',
    type: 'photo',
    aspectRatio: '4:5',
    recommendedFileName: 's03-ferrari-cars.jpg',
    description: 'Mobil Ferrari dan identitas mereknya',
    src: '',
    scrimStrength: 'normal',
  },
  {
    id: 'S04-TIFOSI-CROWD',
    section: 'SECTION 04',
    type: 'photo',
    aspectRatio: '4:5',
    recommendedFileName: 's04-tifosi-crowd.jpg',
    description: 'Kerumunan Tifosi Ferrari di tribun Monza',
    src: '',
    scrimStrength: 'normal',
  },
  {
    id: 'S05-MONZA-AERIAL',
    section: 'SECTION 05',
    type: 'photo',
    aspectRatio: '16:9',
    recommendedFileName: 's05-monza-aerial.jpg',
    description: 'Foto udara sirkuit Autodromo Nazionale Monza',
    src: '',
    scrimStrength: 'normal',
  },
  {
    id: 'S06-MONZA-EXPERIENCE',
    section: 'SECTION 06',
    type: 'photo',
    aspectRatio: '4:5',
    recommendedFileName: 's06-monza-experience.jpg',
    description: 'Podium, Press Room, atau kendaraan Track Tour',
    src: '',
    scrimStrength: 'normal',
  },
  {
    id: 'S07-ANTONELLI-PODIUM-2026',
    section: 'SECTION 07',
    type: 'photo',
    aspectRatio: '4:5',
    recommendedFileName: 's07-antonelli-podium-2026.jpg',
    description: 'Kimi Antonelli dan podium Grand Prix Italia 2026',
    src: '',
    scrimStrength: 'normal',
  },
  {
    id: 'S08-MUSEUM-INTERIOR',
    section: 'SECTION 08',
    type: 'photo',
    aspectRatio: '4:5',
    recommendedFileName: 's08-museum-interior.jpg',
    description: 'Interior Ferrari Museum Maranello dan koleksinya',
    src: '',
    scrimStrength: 'normal',
  },
  {
    id: 'S09-MUSEUM-SCENE',
    section: 'SECTION 09',
    type: 'photo',
    aspectRatio: '16:9',
    recommendedFileName: 's09-museum-scene.jpg',
    description: 'Ruang pamer Ferrari Museum, satu gambar untuk seluruh scene',
    src: '',
    scrimStrength: 'normal',
  },
  {
    id: 'S10-MOTOR-VALLEY-LAMBORGHINI',
    section: 'SECTION 10',
    type: 'photo',
    aspectRatio: '3:2',
    recommendedFileName: 's10-motor-valley-lamborghini.jpg',
    description: 'Lamborghini Museum, Sant’Agata Bolognese',
    src: '',
    scrimStrength: 'normal',
  },
  {
    id: 'S10-MOTOR-VALLEY-PAGANI',
    section: 'SECTION 10',
    type: 'photo',
    aspectRatio: '3:2',
    recommendedFileName: 's10-motor-valley-pagani.jpg',
    description: 'Pagani Museum, San Cesario sul Panaro',
    src: '',
    scrimStrength: 'normal',
  },
  {
    id: 'S10-MOTOR-VALLEY-DUCATI',
    section: 'SECTION 10',
    type: 'photo',
    aspectRatio: '3:2',
    recommendedFileName: 's10-motor-valley-ducati.jpg',
    description: 'Ducati Museum, Bologna',
    src: '',
    scrimStrength: 'normal',
  },
  {
    id: 'S11-OUTRO-MAIN',
    section: 'SECTION 11',
    type: 'photo',
    aspectRatio: '16:9',
    recommendedFileName: 's11-outro-main.jpg',
    description: 'Visual penutup yang kuat',
    src: '',
    scrimStrength: 'normal',
  },
]

// Mencari satu entri media lewat ID. Dipakai semua komponen media.
export function getMediaById(mediaId) {
  return mediaManifest.find((entry) => entry.id === mediaId)
}

// Kekuatan scrim per scene: 'normal' atau 'strong' untuk foto yang terlalu terang
// di sisi kolom teks. Diatur per entri di atas, dibaca oleh SceneSection.
export function getScrimStrength(mediaId) {
  const entry = getMediaById(mediaId)
  return entry && entry.scrimStrength === 'strong' ? 'strong' : 'normal'
}
