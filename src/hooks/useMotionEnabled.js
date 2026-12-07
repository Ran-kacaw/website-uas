import { useCallback, useEffect, useState } from 'react'

// Membaca setelan "kurangi gerakan" dari sistem operasi pengunjung.
function readSystemReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Satu nilai pusat untuk seluruh gerakan halaman: gabungan tombol Pause motion
// dan setelan sistem. Dipakai App, Navbar, Preloader, dan semua animasi.
export function useMotionEnabled() {
  const [systemReduced, setSystemReduced] = useState(readSystemReducedMotion)
  const [pausedByVisitor, setPausedByVisitor] = useState(false)

  useEffect(() => {
    if (!window.matchMedia) return undefined
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (event) => setSystemReduced(event.matches)
    query.addEventListener('change', handleChange)
    return () => query.removeEventListener('change', handleChange)
  }, [])

  const toggleMotion = useCallback(() => setPausedByVisitor((value) => !value), [])

  return {
    motionEnabled: !systemReduced && !pausedByVisitor,
    pausedByVisitor,
    systemReduced,
    toggleMotion,
  }
}
