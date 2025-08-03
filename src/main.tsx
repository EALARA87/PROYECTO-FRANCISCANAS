import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
// import  "./styles/navigation-menu.css"
// import  "./styles/plugins.css"
// import  "./styles/shortcodes.css"
// import  "./styles/style.css"


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
