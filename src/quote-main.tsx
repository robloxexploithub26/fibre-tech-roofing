import React from 'react'
import ReactDOM from 'react-dom/client'
import QuotePage from './QuotePage'
import './analytics'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QuotePage />
  </React.StrictMode>,
)
