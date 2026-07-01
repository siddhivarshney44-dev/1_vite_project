import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import ComponentforTailwind from './ComponentforTailwand.jsx'  

import './style.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <App />
    // <ComponentforTailwind />
   
  // </StrictMode>,
)
