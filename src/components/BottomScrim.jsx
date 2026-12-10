// Gradasi merah di kaki layar. Berdiri sendiri: tidak menempel pada latar halaman
// maupun pada layer preloader. Hanya opacity yang diubah oleh GSAP
// (src/animations/revealBottomScrim.js), sisanya CSS.
export function BottomScrim() {
  return <div className="bottom-scrim" data-bottom-scrim aria-hidden="true" />
}
