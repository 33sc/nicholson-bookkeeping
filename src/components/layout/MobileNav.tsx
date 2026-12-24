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
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const first = panel.current?.querySelector<HTMLElement>('a, button')
    first?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        // Hand focus back to the menu button so keyboard users carry on from where they were
        const toggle = panel.current?.closest('header')?.querySelector<HTMLElement>('[aria-controls="mobile-menu"]')
        onClose()
        toggle?.focus()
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
          lastEl.focus()
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault()
          firstEl.focus()
        }
      }
    }
    const onResize = () => window.matchMedia('(min-width: 64em)').matches && onClose()
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = prevOverflow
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
      className="on-dark fixed inset-x-0 bottom-0 top-header z-40 overflow-y-auto bg-navy lg:hidden"
      data-track-location="mobile-menu"
    >
      <Swoosh className="pointer-events-none absolute -right-24 bottom-24 w-[34rem] text-white/[0.04]" />
      <nav aria-label="Mobile" className="wrap relative flex min-h-full flex-col pb-[calc(2rem+env(safe-area-inset-bottom))] pt-4">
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
        <div className="mt-auto pt-10">
          <EnquiryLink location="mobile-menu" className="btn btn-accent w-full" onClick={onClose}>
            Speak to Jackie <Icon name="arrow" size={18} />
          </EnquiryLink>
          <div className="mt-6 grid gap-1 text-white/80">
            <a href={site.phone.href} className="flex items-center gap-3 py-2 hover:text-white">
              <Icon name="phone" className="text-teal-300" /> <span className="tabular-nums">{site.phone.display}</span>
            </a>
            <a href={`mailto:${site.email}`} className="flex min-w-0 items-center gap-3 py-2 hover:text-white">
              <Icon name="mail" className="text-teal-300" /> <span className="text-[0.9375rem] [overflow-wrap:anywhere]"><EmailText email={site.email} /></span>
            </a>
          </div>
        </div>
      </nav>
    </div>
  )
}
