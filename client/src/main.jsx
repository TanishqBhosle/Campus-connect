import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Toaster } from 'react-hot-toast'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Toaster 
      position="top-center"
      toastOptions={{
        className: 'font-sans font-bold text-sm rounded-2xl shadow-2xl border border-slate-100',
        duration: 4000,
        style: {
          padding: '16px 24px',
          color: '#0f172a',
          background: '#ffffff',
        },
      }}
    />
    <App />
  </StrictMode>,
)
