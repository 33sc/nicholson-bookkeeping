import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/index.css'
import './styles/southsea-footer.css'
import { App } from './App'
import { matchRoute } from './routes'
import { initAnalytics } from './lib/analytics'

async function start() {
  const route = matchRoute(window.location.pathname)
  const mod = await route.load()
  const Page = mod.default
  const tree = (
    <App route={route}>
      <Page {...(route.props ?? {})} />
    </App>
  )
  const root = document.getElementById('root')!
  if (root.firstElementChild) {
    hydrateRoot(root, tree)
  } else {
    // Dev server (no prerendered HTML)
    document.title = route.title
    createRoot(root).render(tree)
  }
  initAnalytics()
}

start()

// Print every FAQ answer, then close the ones that were closed before.
window.addEventListener('beforeprint', () => {
  document.querySelectorAll<HTMLDetailsElement>('details:not([open])').forEach((d) => {
    d.dataset.printOpened = ''
    d.open = true
  })
})
window.addEventListener('afterprint', () => {
  document.querySelectorAll<HTMLDetailsElement>('details[data-print-opened]').forEach((d) => {
    d.open = false
    delete d.dataset.printOpened
  })
})
