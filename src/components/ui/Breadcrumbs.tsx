import { useRoute } from '@/lib/route-context'
import { cn } from '@/lib/cn'

export function Breadcrumbs({ dark = false, className }: { dark?: boolean; className?: string }) {
  const route = useRoute()
  if (!route.crumbs) return null
  return (
    <nav aria-label="Breadcrumb" className={cn('text-small', className)}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {route.crumbs.map((c, i) => {
          const last = i === route.crumbs!.length - 1
          return (
            <li key={c.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className={dark ? 'text-white/70' : 'text-slate'}>
                  {c.name}
                </span>
              ) : (
                <>
                  <a
                    href={c.path}
                    className={cn(
                      'underline decoration-1 underline-offset-4 transition-colors',
                      dark
                        ? 'text-white/85 decoration-white/30 hover:text-white hover:decoration-white'
                        : 'text-navy decoration-navy/25 hover:decoration-navy',
                    )}
                  >
                    {c.name}
                  </a>
                  <span aria-hidden="true" className={dark ? 'text-white/40' : 'text-slate-500'}>
                    /
                  </span>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
