import React from 'react'
import ReactDOM from 'react-dom/client'
import MaterialPage from './MaterialPage'
import { getRoofingMaterial } from './config/materials'
import './analytics'
import './styles.css'

const material = getRoofingMaterial(window.location.pathname)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MaterialPage material={material} />
  </React.StrictMode>,
)
