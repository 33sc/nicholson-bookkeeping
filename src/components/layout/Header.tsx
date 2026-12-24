import { useCallback, useEffect, useRef, useState, useId } from 'react'
import { useRoute } from '@/lib/route-context'
import { site } from '@/config/site'
import { featuredServices, supportingServices } from '@/content/services'
import { Logo } from '@/components/brand/Brand'
import { ServiceGlyph } from '@/components/brand/ServiceGlyph'
import { Icon } from '@/components/ui/Icon'
import { EnquiryLink } from '@/components/ui/EnquiryLink'
import { MobileNav } from './MobileNav'
import { cn } from '@/lib/cn'
import { primaryNav } from '@/content/navigation'

function isActive(current: string, href: string) {
  if (href === '/') return current === '/'
  return current.startsWith(href.replace(/#.*$/, '')) && !href.includes('#')
}

export function Header() {
  const route = useRoute()
  const [scrolled, setScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  // Stable, so the menu's open/close effect runs once per open rather than on every re-render
  const closeMobile = useCallback(() => setMobileOpen(false), [])
  const servicesRef = useRef<HTMLLIElement>(null)
  const servicesBtn = useRef<HTMLButtonElement>(null)
  const hoverTimer = useRef<number | undefined>(undefined)
  const headerRef = useRef<HTMLElement>(null)
  const panelId = useId()

  // Publish the header's real height. With a large browser text size the header can wrap onto
  // two rows; the mobile menu, sticky elements and anchor offsets all read --header-h.
  useEffect(() => {
    const el = headerRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const root = document.documentElement
    const set = () => root.style.setProperty('--header-h', `${Math.round(el.getBoundingClientRect().height)}px`)
    set()
    const ro = new ResizeObserver(set)
    ro.observe(el)
    return () => {
      ro.disconnect()
      root.style.removeProperty('--header-h')
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the services panel on outside click / Escape
  useEffect(() => {
    if (!servicesOpen) return
    const onDown = (e: PointerEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false)
        servicesBtn.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [servicesOpen])

  const dark = route.theme === 'dark' && !scrolled && !mobileOpen
  const onNavy = dark || mobileOpen
  const servicesActive = route.path.startsWith('/services/')

  const openWithHover = (open: boolean) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setServicesOpen(open), open ? 80 : 220)
  }

  return (
    <header
      ref={headerRef}
      data-track-location="header"
      className={cn(
        'sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-400 ease-out',
        onNavy ? 'on-dark bg-navy' : route.theme === 'light' && !scrolled ? 'bg-ivory' : 'bg-white',
        scrolled && !mobileOpen ? 'shadow-[0_1px_0_rgba(16,36,61,0.08),0_12px_32px_-24px_rgba(16,36,61,0.35)]' : '',
      )}
    >
      {/* Controls are sized in px and the row may wrap, so a large browser text size never pushes
          the Menu button off screen. At the standard text size this is the same single row. */}
      <div className="header-bar mx-auto flex min-h-[68px] w-full max-w-site flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2 sm:gap-x-6 lg:min-h-[80px]">
        <a href="/" className="relative -m-2 block p-2" aria-label="Nicholson Bookkeeping Solutions, home">
          <span className="relative block h-[26px] w-[119px] min-[22.5em]:h-[30px] min-[22.5em]:w-[137px] lg:h-[36px] lg:w-[165px]">
            <Logo
              variant="navy"
              eager
              className={cn('absolute inset-0 h-full w-full transition-opacity duration-400', onNavy ? 'opacity-0' : 'opacity-100')}
            />
            <Logo
              variant="white"
              eager
              className={cn('absolute inset-0 h-full w-full transition-opacity duration-400', onNavy ? 'opacity-100' : 'opacity-0')}
            />
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center lg:flex">
          <ul className="flex items-center gap-1 xl:gap-2">
            <li
              ref={servicesRef}
              className="relative"
              onMouseEnter={() => openWithHover(true)}
              onMouseLeave={() => openWithHover(false)}
              onBlur={(e) => {
                if (!servicesRef.current?.contains(e.relatedTarget as Node)) setServicesOpen(false)
              }}
            >
              <button
                ref={servicesBtn}
                type="button"
                aria-expanded={servicesOpen}
                aria-controls={panelId}
                onClick={() => setServicesOpen((o) => !o)}
                className={cn('nav-link group', onNavy ? 'text-white/90 hover:text-white' : 'text-navy hover:text-teal-700')}
                data-active={servicesActive || undefined}
              >
                Services
                <Icon
                  name="chevronDown"
                  size={16}
                  className={cn('transition-transform duration-400 ease-out', servicesOpen && 'rotate-180')}
                />
              </button>
              <div
                id={panelId}
                hidden={!servicesOpen}
                className="absolute left-1/2 top-full z-10 w-[min(46rem,calc(100vw-4rem))] -translate-x-[38%] pt-3"
              >
                <div className="fade-up overflow-hidden rounded-md border border-line bg-white text-navy shadow-panel" style={{ '--d': '0ms' } as React.CSSProperties}>
                  <div className="grid grid-cols-[1.08fr_1fr]">
                    <div className="border-r border-line bg-ivory p-6">
                      <p className="eyebrow eyebrow--plain mb-4 text-slate-500">Most asked about</p>
                      <ul className="space-y-1">
                        {featuredServices.map((s) => (
                          <li key={s.slug}>
                            <a
                              href={`/services/${s.slug}/`}
                              className="group/item -mx-3 flex gap-4 rounded-sm p-3 transition-colors hover:bg-white"
                              aria-current={route.path === `/services/${s.slug}/` ? 'page' : undefined}
                            >
                              <span className="grid h-12 w-12 flex-none place-items-center rounded-sm border border-line bg-white text-navy">
                                <ServiceGlyph slug={s.slug} className="h-7 w-7" />
                              </span>
                              <span>
                                <span className="block font-serif text-[1.25rem] leading-tight text-navy group-hover/item:text-teal-700">
                                  {s.name}
                                </span>
                                <span className="mt-1 block text-[0.9375rem] leading-snug text-slate">{s.summary}</span>
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-6">
                      <p className="eyebrow eyebrow--plain mb-4 text-slate-500">Also available</p>
                      <ul className="space-y-0.5">
                        {supportingServices.map((s) => (
                          <li key={s.slug}>
                            <a
                              href={`/services/${s.slug}/`}
                              className="group/item -mx-3 flex items-center gap-3 rounded-sm px-3 py-2.5 transition-colors hover:bg-ivory"
                              aria-current={route.path === `/services/${s.slug}/` ? 'page' : undefined}
                            >
                              <ServiceGlyph slug={s.slug} className="h-6 w-6 text-navy" />
                              <span className="font-medium text-navy group-hover/item:text-teal-700">{s.name}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-6 border-t border-line px-6 py-4 text-[0.9375rem]">
                    <a href="/services/" className="arrow-link">
                      All services <Icon name="arrow" size={16} />
                    </a>
                    <a href="/support-finder/" className="text-slate transition-colors hover:text-teal-700">
                      Not sure what you need? <span className="font-semibold text-teal-700 underline decoration-teal-700/30 underline-offset-4">Try the support finder</span>
                    </a>
                  </div>
                </div>
              </div>
            </li>
            {primaryNav.map((item) => {
              const active = isActive(route.path, item.href)
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    data-active={active || undefined}
                    className={cn('nav-link', onNavy ? 'text-white/90 hover:text-white' : 'text-navy hover:text-teal-700')}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-[6px] max-lg:ml-auto min-[22.5em]:gap-2 sm:gap-3">
          <a
            href={site.phone.href}
            className={cn(
              'group hidden items-center gap-2.5 rounded-sm px-3 py-2 text-[0.9375rem] font-medium transition-colors lg:inline-flex',
              onNavy ? 'text-white/90 hover:text-white' : 'text-navy hover:text-teal-700',
            )}
            aria-label={`Call Jackie on ${site.phone.display}`}
          >
            <Icon name="phone" size={18} className={onNavy ? 'text-teal-300' : 'text-teal-700'} />
            <span className="hidden tabular-nums xl:inline">{site.phone.display}</span>
          </a>
          <EnquiryLink
            location="header"
            className={cn('btn hidden min-h-[2.875rem] px-5 text-[0.9375rem] sm:inline-flex', onNavy ? 'btn-accent' : 'btn-primary')}
          >
            Speak to Jackie
          </EnquiryLink>
          <a
            href={site.phone.href}
            className={cn(
              'grid h-[44px] w-[44px] flex-none place-items-center rounded-sm transition-colors lg:hidden',
              onNavy ? 'text-white hover:bg-white/10' : 'text-navy hover:bg-navy/5',
            )}
            aria-label={`Call Jackie on ${site.phone.display}`}
          >
            <Icon name="phone" size={21} />
          </a>
          <button
            type="button"
            className={cn(
              'inline-flex min-h-[44px] items-center gap-[8px] rounded-sm px-[8px] text-[0.9375rem] font-semibold leading-tight transition-colors min-[22.5em]:px-3 lg:hidden',
              onNavy ? 'text-white hover:bg-white/10' : 'text-navy hover:bg-navy/5',
            )}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            <Icon name={mobileOpen ? 'close' : 'menu'} size={22} />
            <span>
              {mobileOpen ? 'Close' : 'Menu'}
              {mobileOpen ? <span className="sr-only"> menu</span> : null}
            </span>
          </button>
        </div>
      </div>
      <MobileNav open={mobileOpen} onClose={closeMobile} />
    </header>
  )
}
