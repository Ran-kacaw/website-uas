// Daftar teknologi dan AI yang dipakai, beserta jalur file logo resmi.
// File logo diletakkan manual di public/logos/tools/. Yang tidak ada menjadi chip placeholder.

export const languageTools = [
  { name: 'React', src: '/logos/tools/react.jpg' },
  { name: 'Tailwind CSS', src: '/logos/tools/tailwindcss.jpg' },
]

// Library sengaja tanpa ikon: tidak ada file ikonnya, dan kotaknya memang dibuat
// sebagai daftar nama saja supaya tidak ada kotak ikon kosong.
export const libraryTools = [{ name: 'GSAP' }, { name: 'Motion' }, { name: 'Lenis' }]

export const aiTools = [
  { name: 'Hermes Agent', src: '/logos/tools/hermes.png' },
  { name: 'DeepSeek V4.1 Flash', src: '/logos/tools/deepseek.webp' },
]

export const languageToolsLabel = 'Language tools'
export const libraryToolsLabel = 'Library tools'
export const aiToolsLabel = 'AI tools'

// Logo brand untuk layar pembuka. Hanya file resmi; yang tidak ada menjadi chip nama.
export const preloaderBrands = [
  { name: 'Ferrari', src: '/logos/brands/ferrari.svg', appearsAt: 15 },
  { name: 'Lamborghini', src: '/logos/brands/lamborghini.svg', appearsAt: 30 },
  { name: 'Maserati', src: '/logos/brands/maserati.svg', appearsAt: 45 },
  { name: 'Alfa Romeo', src: '/logos/brands/alfa-romeo.svg', appearsAt: 60 },
  { name: 'Pagani', src: '/logos/brands/pagani.svg', appearsAt: 75 },
  { name: 'Formula 1', src: '/logos/brands/formula-1.svg', appearsAt: 90 },
]
