export function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function scrollToId(id, focusEl = null, block = 'center') {
  const target = document.getElementById(id)
  if (!target) return

  const reduced = prefersReducedMotion()
  target.scrollIntoView({
    behavior: reduced ? 'auto' : 'smooth',
    block,
  })

  if (focusEl && typeof focusEl.focus === 'function') {
    const delay = reduced ? 0 : 340
    window.setTimeout(() => {
      focusEl.focus({ preventScroll: true })
    }, delay)
  }
}
