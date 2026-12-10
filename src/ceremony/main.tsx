// Imports

// React imports
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// CSS imports
import '../styles/index.css'

// TSX imports
import Ceremony from './Ceremony.tsx'

// Rendering element
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Ceremony />
  </StrictMode>,
)
