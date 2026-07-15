import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from './app/App'
import { StudioProvider } from './app/StudioProvider'
import './styles/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode><StudioProvider><BrowserRouter><AppRoutes /></BrowserRouter></StudioProvider></StrictMode>,
)
