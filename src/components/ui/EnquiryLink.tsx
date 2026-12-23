import type { ReactNode, MouseEvent } from 'react'
import { enquiryHref, rememberService, SERVICE_EVENT, ENQUIRY_ANCHOR } from '@/lib/enquiry'
import type { ServiceSlug } from '@/content/services'
import { track } from '@/lib/analytics'

/**
 * Link to the enquiry form. Pre-selects `service` in the form, remembers it
 * for later pages, and scrolls to the form if one is already on the page.
 * Without JavaScript it is a normal link to /contact/?service=…
 */
export function EnquiryLink({
  service,
  children,
  className,
  location = 'page',
  onClick: onClickProp,
  ...rest
}: {
  service?: ServiceSlug | null
  children: ReactNode
  className?: string
  location?: string
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    onClickProp?.(e)
    if (service) rememberService(service)
    track(service ? 'service_enquiry_click' : 'cta_click', { location, service: service ?? 'none' })
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const form = document.getElementById(ENQUIRY_ANCHOR)
    if (!form) return
    e.preventDefault()
    window.dispatchEvent(new CustomEvent(SERVICE_EVENT, { detail: service ?? null }))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    window.setTimeout(
      () => form.querySelector<HTMLElement>('input:not([type=hidden]):not([tabindex="-1"])')?.focus({ preventScroll: true }),
      reduce ? 0 : 650,
    )
  }
  return (
    <a href={enquiryHref(service)} className={className} onClick={onClick} {...rest}>
      {children}
    </a>
  )
}
