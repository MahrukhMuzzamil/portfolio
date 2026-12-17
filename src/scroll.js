let lenis = null

export function setLenis(instance) {
  lenis = instance
}

export function scrollToId(id) {
  const target = id === 'top' ? 0 : document.getElementById(id)
  if (target === null) return
  if (lenis) lenis.scrollTo(target, { offset: -80, duration: 1.4 })
  else if (target === 0) window.scrollTo({ top: 0, behavior: 'smooth' })
  else target.scrollIntoView({ behavior: 'smooth' })
}

/** Move the page by a number of pixels straight away (used when dragging the walker). */
export function scrollByPx(dy) {
  if (lenis) lenis.scrollTo(lenis.scroll + dy, { immediate: true })
  else window.scrollBy(0, dy)
}

/** Freeze page scrolling while a modal is open. */
export function lockScroll(locked) {
  if (lenis) (locked ? lenis.stop() : lenis.start())
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
