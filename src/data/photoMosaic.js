// Tujuh kotak foto halaman 3. Belum ada file asli: setiap kotak tampil sebagai placeholder
// berlabel. Untuk memasang foto nanti cukup isi `src` — kotaknya sudah memakai object-cover
// dan rasio tetap, jadi tidak ada komponen yang perlu diubah.
//
// `width` dan `align` hanya mengatur sebaran di kolom kanan supaya tidak menumpuk di satu titik.

export const photoMosaic = [
  {
    id: 'PIC-01',
    type: 'photo',
    aspectRatio: '1:1',
    description: 'Foto 1 — bingkai persegi',
    ratio: '1 / 1',
    width: '46%',
    align: 'start',
    src: '/media/pic-01.jpg',
  },
  {
    id: 'PIC-02',
    type: 'photo',
    aspectRatio: '3:4',
    description: 'Foto 2 — bingkai potret',
    ratio: '3 / 4',
    width: '36%',
    align: 'end',
    src: '/media/pic-02.jpg',
  },
  {
    id: 'PIC-03',
    type: 'photo',
    aspectRatio: '3:4',
    description: 'Foto 3 — bingkai potret',
    ratio: '3 / 4',
    width: '40%',
    align: 'start',
    src: '/media/pic-03.jpg',
  },
  {
    id: 'PIC-04',
    type: 'photo',
    aspectRatio: '16:9',
    description: 'Foto 4 — bingkai lebar',
    ratio: '16 / 9',
    width: '54%',
    align: 'start',
    src: '/media/pic-04.jpg',
  },
  {
    id: 'PIC-05',
    type: 'photo',
    aspectRatio: '2:3',
    description: 'Foto 5 — bingkai potret tinggi',
    ratio: '2 / 3',
    width: '34%',
    align: 'end',
    src: '/media/pic-05.jpg',
  },
  {
    id: 'PIC-06',
    type: 'photo',
    aspectRatio: '3:4',
    description: 'Foto 6 — bingkai potret',
    ratio: '3 / 4',
    width: '40%',
    align: 'start',
    src: '/media/pic-06.jpg',
  },
  {
    id: 'PIC-07',
    type: 'photo',
    aspectRatio: '3:2',
    description: 'Foto 7 — bingkai lanskap',
    ratio: '3 / 2',
    width: '48%',
    align: 'end',
    src: '/media/pic-07.jpg',
  },
]
