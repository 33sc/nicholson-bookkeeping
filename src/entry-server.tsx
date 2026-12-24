import { renderToString } from 'react-dom/server'
import { App } from './App'
import { routes, notFoundRoute, type RouteDef } from './routes'
import { buildHead, type HeadOptions } from './lib/seo'

export { routes, notFoundRoute }

export async function render(route: RouteDef, opts: HeadOptions) {
  const mod = await route.load()
  const Page = mod.default
  const html = renderToString(
    <App route={route}>
      <Page {...(route.props ?? {})} />
    </App>,
  )
  return { html, head: buildHead(route, opts) }
}
