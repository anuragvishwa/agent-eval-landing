import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { VideoPage } from './pages/VideoPage.jsx'
import { HydraquipPage, HYDRAQUIP_PATH } from './pages/HydraquipPage.jsx'

const tree = (
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/video" element={<VideoPage />} />
        <Route path={HYDRAQUIP_PATH} element={<HydraquipPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)

// The build prerenders the landing page into #root (scripts/prerender.mjs).
// On "/" React picks that HTML up; any other route starts from an empty root.
const root = document.getElementById('root')
if (window.location.pathname === '/' && root.firstElementChild) {
  hydrateRoot(root, tree)
} else {
  root.textContent = ''
  createRoot(root).render(tree)
}
