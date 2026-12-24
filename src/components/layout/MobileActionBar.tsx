import { useEffect, useRef, useState } from 'react'
import { site } from '@/config/site'
import { Icon } from '@/components/ui/Icon'
import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { ENQUIRY_ANCHOR } from '@/lib/enquiry'
import { cn } from '@/lib/cn'
import { useRoute } from '@/lib/route-context'

/** Pages where the bar would only get in the way of the main task. */
const HIDDEN_ON = ['/contact/', '/support-finder/']

/**
 * Discreet contact bar for small screens. Appears once the visitor has
 * scrolled past the first screen; steps aside near the form and footer.
 * Not shown at all where the screen is short for the chosen text size
 * (landscape phones, large browser text): there it would cover too much.
 */
export function MobileActionBar() {
  const route = useRoute()
  const disabled = HIDDEN_ON.includes(route.path)
  const [visible, setVisible] = useState(false)
  const bar = useRef<HTMLElement>(null)

  // While the bar is showing, keep keyboard focus and in-page links clear of it
  useEffect(() => {
    const root = document.documentElement
    const h = visible ? bar.current?.offsetHeight ?? 0 : 0
    if (h) root.style.scrollPaddingBottom = `${h + 8}px`
    else root.style.removeProperty('scroll-padding-bottom')
    return () => {
      root.style.removeProperty('scroll-padding-bottom')
    }
  }, [visible])

  useEffect(() => {
    if (disabled) return
    const blockers = [document.getElementById(ENQUIRY_ANCHOR), document.querySelector('footer')].filter(
      Boolean,
    ) as Element[]
    const inView = new Set<Element>()
    let pastFold = false
    const update = () => setVisible(pastFold && inView.size === 0)
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) inView.add(e.target)
        else inView.delete(e.target)
      }
      update()
    })
    blockers.forEach((b) => io.observe(b))
    const onScroll = () => {
      const next = window.scrollY > window.innerHeight * 0.85
      if (next !== pastFold) {
        pastFold = next
        update()
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [disabled])

  if (disabled) return null

  return (
    // A labelled landmark, so screen reader users can find (or skip) the two shortcuts
    <aside
      ref={bar}
      aria-label="Contact Jackie"
      data-track-location="mobile-bar"
      className={cn(
        'on-dark fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy pb-[env(safe-area-inset-bottom)] transition-transform duration-400 ease-out lg:hidden [@media(max-height:34em)]:hidden',
        visible ? 'translate-y-0' : 'pointer-events-none translate-y-full',
      )}
      aria-hidden={!visible}
    >
      <div className="bar-wrap mx-auto grid w-full max-w-site grid-cols-2 gap-3 py-3">
        <a href={site.phone.href} className="btn btn-ghost-light min-h-12 px-3 text-[0.9375rem]" tabIndex={visible ? 0 : -1}>
          {/* Icon dropped when the text is very large for the screen, so "Jackie" stays whole */}
          <Icon name="phone" size={18} className="text-teal-300 narrow:hidden" /> Call Jackie
        </a>
        <EnquiryLink location="mobile-bar" className="btn btn-accent min-h-12 px-3 text-[0.9375rem]" tabIndex={visible ? 0 : -1}>
          Send a message
        </EnquiryLink>
      </div>
    </aside>
  )
}
