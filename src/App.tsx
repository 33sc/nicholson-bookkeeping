import { useEffect, type ReactNode } from 'react'
import type { RouteDef } from './routes'
import { RouteContext } from './lib/route-context'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { MobileActionBar } from './components/layout/MobileActionBar'
import { RevealController } from './components/ui/Reveal'

export function App({ route, children }: { route: RouteDef; children: ReactNode }) {
  // Marks the page as interactive (used by automated tests and available to CSS)
  useEffect(() => {
    document.documentElement.dataset.hydrated = 'true'
  }, [])
  return (
    <RouteContext.Provider value={route}>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <MobileActionBar />
      <RevealController />
    </RouteContext.Provider>
  )
}
