import { createContext, useContext } from 'react'
import type { RouteDef } from '@/routes'

export const RouteContext = createContext<RouteDef | null>(null)

export function useRoute(): RouteDef {
  const r = useContext(RouteContext)
  if (!r) throw new Error('useRoute must be used inside <App>')
  return r
}
