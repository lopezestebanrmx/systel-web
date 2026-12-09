// SSR entry used only at build time by scripts/prerender.mjs.
import { renderToStaticMarkup } from 'react-dom/server'
import { HomePage } from './pages/HomePage'
import { PrivacyPage } from './pages/PrivacyPage'
import { ProjectsPage } from './pages/ProjectsPage'
import type { PageId } from './site'

export function render(page: PageId): string {
  switch (page) {
    case 'home':
      return renderToStaticMarkup(<HomePage />)
    case 'projects':
      return renderToStaticMarkup(<ProjectsPage />)
    case 'privacy':
      return renderToStaticMarkup(<PrivacyPage />)
  }
}
