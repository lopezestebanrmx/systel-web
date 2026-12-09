// Dev only: the build prerenders the page to plain HTML and ships no JavaScript (scripts/prerender.mjs).
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ProjectsPage } from './pages/ProjectsPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProjectsPage />
  </StrictMode>,
)
