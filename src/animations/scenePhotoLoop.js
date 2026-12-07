import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Satu nilai kecepatan dipakai bersama semua scene: kecepatan dihitung dari scroll,
// bukan dari masing-masing foto, supaya 11 loop tidak menghitung hal yang sama.
const sharedSpeed = { value: 1 }
const registeredLoops = new Set()
let resetTimer = 0

// Membuat loop zoom + geser 20 detik untuk satu scene foto.
// Hanya berjalan saat scene terlihat, dan berhenti sendiri saat keluar layar.
export function createScenePhotoLoop(sceneElement) {
  const imageLayer = sceneElement.querySelector('.scene__image-layer')
  if (!imageLayer) return null

  const mediaMatcher = gsap.matchMedia()
  let timeline = null

  mediaMatcher.add(
    { isDesktop: '(min-width: 901px)', isMobile: '(max-width: 900px)' },
    (context) => {
      const { isMobile } = context.conditions
      const drift = isMobile ? 0 : 1.2

      timeline = gsap
        .timeline({ paused: true, repeat: -1, yoyo: true, defaults: { ease: 'sine.inOut' } })
        .fromTo(
          imageLayer,
          { scale: 1.06, xPercent: -drift, yPercent: -drift * 0.7 },
          { scale: isMobile ? 1.1 : 1.16, xPercent: drift, yPercent: drift * 0.7, duration: 20 }
        )

      timeline.timeScale(sharedSpeed.value)

      return () => {
        timeline.kill()
        timeline = null
      }
    }
  )

  const loop = {
    timeline: null,
    get isRunning() {
      return Boolean(timeline && timeline.isActive())
    },
    play() {
      timeline && timeline.play()
    },
    pause() {
      if (!timeline) return
      timeline.pause()
      timeline.timeScale(1)
    },
  }

  registeredLoops.add(loop)

  const visibilityTrigger = ScrollTrigger.create({
    trigger: sceneElement,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) => {
      if (self.isActive) loop.play()
      else pauseSceneLoopAndResetSpeed(loop)
    },
  })

  return {
    loop,
    destroy: () => {
      visibilityTrigger.kill()
      registeredLoops.delete(loop)
      mediaMatcher.revert()
    },
  }
}

// Menghentikan loop dan mengembalikan kecepatannya ke 1x saat scene keluar layar.
// Tanpa ini, scene yang masuk kembali membawa kecepatan dorongan yang sudah basi.
export function pauseSceneLoopAndResetSpeed(loop) {
  if (!loop) return
  loop.pause()
}

// Menghubungkan kecepatan scroll ke timeScale semua loop sekaligus.
// Dipanggil sekali di App, bukan sekali per scene.
export function connectScrollVelocityToSceneLoops() {
  const applySpeedToAllLoops = () => {
    registeredLoops.forEach((loop) => {
      if (loop.timeline) loop.timeline.timeScale(sharedSpeed.value)
    })
  }

  const velocityTrigger = ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      const targetSpeed = gsap.utils.clamp(1, 4, 1 + Math.abs(self.getVelocity()) / 800)
      gsap.to(sharedSpeed, {
        value: targetSpeed,
        duration: 0.35,
        overwrite: true,
        onUpdate: applySpeedToAllLoops,
      })

      clearTimeout(resetTimer)
      resetTimer = setTimeout(() => {
        gsap.to(sharedSpeed, {
          value: 1,
          duration: 0.9,
          ease: 'power2.out',
          overwrite: true,
          onUpdate: applySpeedToAllLoops,
        })
      }, 180)
    },
  })

  return () => {
    clearTimeout(resetTimer)
    velocityTrigger.kill()
    registeredLoops.clear()
  }
}
