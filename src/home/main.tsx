// Imports

// React imports
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// CSS imports
import '../styles/index.css'
import '../styles/home.css'

// TSX imports
import Home from './Home.tsx'

// Rendering element
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Home />
  </StrictMode>,
)
