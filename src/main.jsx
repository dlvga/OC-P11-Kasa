import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Router from "./router/index.jsx";
import './styles/main.scss'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router />
  </StrictMode>,
)
