import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Themecomponent } from './context/themecontext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Themecomponent>
      <App />
    </Themecomponent>
  </StrictMode>,
)
