import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
import { LostItemsProvider } from './providers/LostItemsProvider'
import { RegisterFormProvider } from './providers/RegisterFormProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <LostItemsProvider>
        <RegisterFormProvider>
          <App />
        </RegisterFormProvider>
      </LostItemsProvider>
    </BrowserRouter>
  </StrictMode>,
)
