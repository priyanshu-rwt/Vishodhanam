import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/css/bootstrap.min.css'
import './assets/css/all.min.css'
import './assets/css/animate.css'
import './assets/css/custom.css'
import './assets/css/style.css'
import './assets/css/responsive.css'
import './assets/css/coustom-animation.css'
import './styles/serenic-theme.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
