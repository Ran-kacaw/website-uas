import { gsap } from 'gsap'

// Menjalankan seluruh rangkaian layar pembuka: bendera bergoyang, angka persentase,
// nama brand muncul di ambang tertentu, lalu tirai terangkat. GSAP memegang semua bagian.
// Durasi maksimum 1,5 detik; tombol Skip memanggil finishNow().
export function playFlagPreloaderTimeline({ root, readyPromise, onFinished }) {
  const slices = Array.from(root.querySelectorAll('.preloader__slice'))
  const counterElement = root.querySelector('[data-preloader-counter]')
  const brandElements = Array.from(root.querySelectorAll('.preloader__brand'))

  const progress = { value: 0 }
  const state = { exiting: false }
  const startedAt = performance.now()

  const waveTween = gsap.to(slices, {
    yPercent: 6,
    duration: 0.6,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true,
    stagger: { each: 0.05, from: 'start' },
  })

  gsap.set(brandElements, { autoAlpha: 0 })

  const paintCounter = () => {
    const shown = Math.round(progress.value)
    if (counterElement) counterElement.textContent = `${shown}%`
    brandElements.forEach((element) => {
      const threshold = Number(element.dataset.appearsAt || 100)
      if (shown >= threshold) gsap.to(element, { autoAlpha: 1, duration: 0.35, overwrite: true })
    })
  }

  gsap.to(progress, { value: 96, duration: 0.95, ease: 'power1.out', onUpdate: paintCounter })

  let exitTimeline = null

  function playExit() {
    if (state.exiting) return
    state.exiting = true
    waveTween.kill()

    exitTimeline = gsap.timeline({ onComplete: onFinished })
    exitTimeline
      .to(progress, { value: 100, duration: 0.18, onUpdate: paintCounter })
      .to(
        slices,
        { yPercent: -115, duration: 0.72, ease: 'power3.inOut', stagger: { each: 0.012 } },
        '>-0.04'
      )
      .to(root, { opacity: 0, duration: 0.32 }, '>-0.28')
  }

  const hardLimitCall = gsap.delayedCall(1.5, playExit)

  Promise.resolve(readyPromise).then(
    () => {
      const elapsed = performance.now() - startedAt
      const wait = Math.max(0, 800 - elapsed) / 1000
      gsap.delayedCall(wait, playExit)
    },
    () => playExit()
  )

  return {
    finishNow: playExit,
    destroy: () => {
      waveTween.kill()
      hardLimitCall.kill()
      if (exitTimeline) exitTimeline.kill()
    },
  }
}
