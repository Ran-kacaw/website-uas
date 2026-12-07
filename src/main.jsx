import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'

import App from './App'
import './styles/index.css'
import './styles/readingFocus.css'

// Plugin GSAP didaftarkan sekali di pintu masuk aplikasi.
gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
