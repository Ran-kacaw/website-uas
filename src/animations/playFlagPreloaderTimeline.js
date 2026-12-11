import { gsap } from 'gsap'

// Rangkaian layar pembuka. Pada kondisi normal seluruhnya selesai tepat 3 detik:
// masuk 2,5 detik (potongan bendera, angka, garis, nama brand), lalu keluar 0,5 detik.
// Kesiapan aset hanya jaring pengaman: kalau huruf/gambar belum siap, keluar ditunda
// sampai siap (maksimal 6 detik) daripada memperlihatkan halaman yang belum jadi.
const EXIT_AT_MS = 2400
const HARD_LIMIT_MS = 6000

export function playFlagPreloaderTimeline({ root, readyPromise, onFinished }) {
  const slices = Array.from(root.querySelectorAll('.preloader__slice'))
  const counterElement = root.querySelector('[data-preloader-counter]')
  const lineElement = root.querySelector('[data-preloader-line]')
  const brandElements = Array.from(root.querySelectorAll('.preloader__brand'))

  const progress = { value: 0 }
  const state = { exiting: false }

  // Gelombang bendera: tiap potong punya fase sendiri supaya gelombangnya berjalan
  // dari kiri ke kanan, bukan seluruh bendera naik-turun serentak.
  const wave = gsap.to(slices, {
    scaleY: 0.82,
    duration: 0.95,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true,
    stagger: { each: 0.045, from: 'start' },
  })

  const paintCounter = () => {
    const shown = Math.round(progress.value)
    if (counterElement) counterElement.textContent = `${shown}%`
    // Tiap nama brand hanya dinyalakan sekali; kalau tidak, tween autoAlpha
    // dibuat ulang tiap frame dan tidak pernah sempat mencapai opacity penuh.
    brandElements.forEach((element) => {
      if (element.dataset.revealed === 'yes') return
      const threshold = Number(element.dataset.appearsAt || 100)
      if (shown >= threshold) {
        element.dataset.revealed = 'yes'
        gsap.to(element, { autoAlpha: 1, duration: 0.35 })
      }
    })
  }

  gsap.set(brandElements, { autoAlpha: 0 })

  // Masuk: bendera turun dari atas mulai dari tengah, angka berjalan, garis digambar.
  const intro = gsap.timeline()
  intro
    .fromTo(
      slices,
      { yPercent: -16, autoAlpha: 0 },
      {
        yPercent: 0,
        autoAlpha: 1,
        duration: 0.55,
        ease: 'power2.out',
        stagger: { each: 0.018, from: 'center' },
      },
      0
    )
    .fromTo(lineElement, { scaleX: 0 }, { scaleX: 1, duration: 2.4, ease: 'power1.inOut' }, 0.05)
    .to(progress, { value: 96, duration: 2.2, ease: 'power1.out', onUpdate: paintCounter }, 0.08)

  let exitTimeline = null

  function playExit() {
    if (state.exiting) return
    state.exiting = true
    wave.kill()
    intro.kill()

    // Keluar: angka ditutup ke 100, brand memudar, potongan bendera terangkat
    // seperti tirai, lalu seluruh lapisan memudar. Totalnya tepat 0,5 detik.
    exitTimeline = gsap.timeline({ onComplete: onFinished })
    exitTimeline
      .to(progress, { value: 100, duration: 0.22, ease: 'power2.out', onUpdate: paintCounter }, 0)
      .to(counterElement, { scale: 1.06, duration: 0.12, yoyo: true, repeat: 1 }, 0)
      .to(lineElement, { scaleX: 1, duration: 0.2, ease: 'power2.out' }, 0)
      .to(brandElements, { autoAlpha: 0, y: -6, duration: 0.24, stagger: 0.01 }, 0)
      .to(
        slices,
        {
          yPercent: -122,
          duration: 0.4,
          ease: 'power3.inOut',
          stagger: { each: 0.004, from: 'start' },
        },
        0.06
      )
      .to(root, { opacity: 0, duration: 0.34, ease: 'power1.in' }, 0.16)
  }

  // Dua syarat keluar: waktu sudah 2,5 detik DAN aset siap.
  const ready = { done: false }
  const budget = { done: false }

  const maybeExit = () => {
    if (ready.done && budget.done) playExit()
  }

  const budgetCall = gsap.delayedCall(EXIT_AT_MS / 1000, () => {
    budget.done = true
    maybeExit()
  })

  const hardLimitCall = gsap.delayedCall(HARD_LIMIT_MS / 1000, () => {
    ready.done = true
    budget.done = true
    playExit()
  })

  Promise.resolve(readyPromise).then(
    () => {
      ready.done = true
      maybeExit()
    },
    () => {
      ready.done = true
      maybeExit()
    }
  )

  return {
    destroy: () => {
      wave.kill()
      intro.kill()
      budgetCall.kill()
      hardLimitCall.kill()
      if (exitTimeline) exitTimeline.kill()
    },
  }
}
