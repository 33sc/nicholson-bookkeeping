import { useEffect, useRef } from 'react'
import { EmailText } from '@/components/ui/EmailText'
import { site } from '@/config/site'
import { services } from '@/content/services'
import { useRoute } from '@/lib/route-context'
import { Icon } from '@/components/ui/Icon'
import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { Swoosh } from '@/components/brand/Brand'
import { primaryNav } from '@/content/navigation'
import { cn } from '@/lib/cn'

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const route = useRoute()
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    // Keep the page behind the menu still without touching html/body overflow. Setting
    // overflow:hidden on both makes <body> a scroll container, which unpins the sticky header
    // (taking the Close button off screen) and can leave iOS Safari with fixed and sticky
    // elements out of place after the menu closes. Instead, swipes and wheel turns are only
    // allowed to scroll the menu itself, and never past its ends.
    let lastY = 0
    const atEnd = (el: HTMLElement, dy: number) =>
      (dy > 0 && el.scrollTop <= 0) || (dy < 0 && el.scrollTop + el.clientHeight >= el.scrollHeight - 1)
    const onTouchStart = (e: TouchEvent) => {
      lastY = e.touches[0]?.clientY ?? 0
    }
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 1 || !e.cancelable) return // leave pinch-zoom alone
      const y = e.touches[0]?.clientY ?? 0
      const dy = y - lastY // positive: finger moving down, content moving towards its top
      lastY = y
      const el = panel.current
      if (!el || !el.contains(e.target as Node) || atEnd(el, dy)) e.preventDefault()
    }
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return // pinch-zoom on a trackpad
      const el = panel.current
      if (!el || !el.contains(e.target as Node) || atEnd(el, -e.deltaY)) e.preventDefault()
    }
    document.addEventListener('touchstart', onTouchStart, { passive: true })
    document.addEventListener('touchmove', onTouchMove, { passive: false })
    document.addEventListener('wheel', onWheel, { passive: false })
    const first = panel.current?.querySelector<HTMLElement>('a, button')
    first?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        // Hand focus back to the menu button so keyboard users carry on from where they were
        const toggle = panel.current?.closest('header')?.querySelector<HTMLElement>('[aria-controls="mobile-menu"]')
        onClose()
        toggle?.focus({ preventScroll: true })
      }
      if (e.key === 'Tab' && panel.current) {
        // Keep focus inside the menu and the header's close button
        const header = panel.current.closest('header')!
        const focusables = Array.from(header.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')).filter(
          (el) => el.offsetParent !== null,
        )
        const firstEl = focusables[0]
        const lastEl = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault()
          lastEl.focus({ preventScroll: true })
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault()
          firstEl.focus({ preventScroll: true })
        }
      }
    }
    const onResize = () => window.matchMedia('(min-width: 64em)').matches && onClose()
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('touchstart', onTouchStart)
      document.removeEventListener('touchmove', onTouchMove)
      document.removeEventListener('wheel', onWheel)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open, onClose])

  const linkCls = (href: string) =>
    cn(
      'flex items-center justify-between py-3 font-serif text-[1.75rem] leading-tight text-white transition-colors hover:text-teal-300',
      route.path.startsWith(href) && href !== '/' && 'text-teal-300',
    )

  return (
    <div
      id="mobile-menu"
      ref={panel}
      hidden={!open}
      className="on-dark fixed inset-x-0 bottom-0 top-header z-40 overflow-y-auto overscroll-contain bg-navy lg:hidden"
      data-track-location="mobile-menu"
    >
      {/* The flourish is clipped by its own wrapper, so it can never make the menu scroll sideways */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Swoosh className="absolute -right-24 bottom-24 w-[34rem] max-w-none text-white/[0.04]" />
      </div>
      <nav aria-label="Mobile" className="wrap relative flex min-h-full flex-col pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-4">
        <ul className="divide-y divide-white/10 border-b border-white/10">
          <li className="py-2">
            <a href="/services/" className={linkCls('/services/')}>
              Services <Icon name="arrow" size={20} className="text-teal-300" />
            </a>
            <ul className="mb-3 grid grid-cols-1 gap-x-6 xs:grid-cols-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <a
                    href={`/services/${s.slug}/`}
                    aria-current={route.path === `/services/${s.slug}/` ? 'page' : undefined}
                    className="block py-2 text-[1rem] text-white/75 transition-colors hover:text-white aria-[current=page]:text-teal-300"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </li>
          {[...primaryNav, { label: 'Support finder', href: '/support-finder/' }, { label: 'Contact', href: '/contact/' }].map(
            (item) => (
              <li key={item.href} className="py-1">
                <a href={item.href} className={linkCls(item.href)} aria-current={route.path === item.href ? 'page' : undefined}>
                  {item.label}
                </a>
              </li>
            ),
          )}
        </ul>
        {/* The main action stays in view at the foot of the menu on any phone height. On very
            short screens (landscape, or a large text size) it simply follows the links instead. */}
        <div className="menu-cta sticky bottom-0 z-10 -mx-gutter mt-auto bg-navy px-gutter pb-[calc(1rem+env(safe-area-inset-bottom))] pt-5 before:pointer-events-none before:absolute before:inset-x-0 before:-top-6 before:h-6 before:bg-gradient-to-t before:from-navy before:to-transparent before:content-[''] [@media(max-height:22em)]:static [@media(max-height:22em)]:pb-4 [@media(max-height:22em)]:before:hidden">
          <EnquiryLink location="mobile-menu" className="btn btn-accent w-full" onClick={onClose}>
            Speak to Jackie <Icon name="arrow" size={18} />
          </EnquiryLink>
        </div>
        <div className="grid gap-1 text-white/80">
            <a href={site.phone.href} className="flex items-center gap-3 py-2 hover:text-white">
              <Icon name="phone" className="text-teal-300" /> <span className="tabular-nums">{site.phone.display}</span>
            </a>
            <a href={`mailto:${site.email}`} className="flex min-w-0 items-center gap-3 py-2 hover:text-white">
              <Icon name="mail" className="text-teal-300" /> <span className="text-[0.9375rem] [overflow-wrap:anywhere]"><EmailText email={site.email} /></span>
            </a>
        </div>
      </nav>
    </div>
  )
}
