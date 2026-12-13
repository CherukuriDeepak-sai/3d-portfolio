import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Demo from '@/components/ui/elias-author-hero.demo'
import './elias.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>
)
