import { useEffect } from 'react'

/**
 * Adds `.is-in` to `.reveal` elements as they enter the viewport.
 * Content is fully visible without JavaScript (the hidden state only
 * applies under `html.js`, with a CSS failsafe) and with reduced motion.
 */
export function RevealController() {
  useEffect(() => {
    const html = document.documentElement
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal, .draw-on-view'))
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      html.classList.add('reveal-ready')
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    html.classList.add('reveal-ready')
    return () => io.disconnect()
  }, [])
  return null
}
