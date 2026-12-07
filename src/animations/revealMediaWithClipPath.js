import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Membuka gambar dengan tirai clip-path dari bawah, sekali per gambar.
// Dipakai pada lapisan media scene (bukan pada elemen yang dipegang loop zoom).
export function revealMediaWithClipPath(target) {
  const imageElements = gsap.utils.toArray(target)
  if (!imageElements.length) return () => {}

  const triggers = imageElements.map((imageElement) =>
    gsap.fromTo(
      imageElement,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: imageElement, start: 'top 92%', once: true },
      }
    )
  )

  return () => triggers.forEach((tween) => tween.scrollTrigger && tween.scrollTrigger.kill())
}

// Menyembunyikan navbar saat scroll turun dan menampilkannya solid saat scroll naik.
// Dipakai Navbar; arah scroll dibaca dari ScrollTrigger, bukan listener manual.
export function hideNavbarOnScrollDownShowOnScrollUp(navElement) {
  if (!navElement) return () => {}

  let isHidden = false

  const trigger = ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      const shouldHide = self.direction === 1 && self.scroll() > 120
      navElement.classList.toggle('is-solid', !shouldHide && self.scroll() > 60)
      navElement.classList.toggle('is-at-top', self.scroll() < 40)

      if (shouldHide === isHidden) return
      isHidden = shouldHide
      gsap.to(navElement, {
        yPercent: shouldHide ? -110 : 0,
        duration: 0.4,
        ease: 'power3.out',
        overwrite: true,
      })
    },
  })

  return () => trigger.kill()
}
