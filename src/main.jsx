import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router'
import './index.scss'
import App from './App.jsx'
import { PrimeReactProvider } from 'primereact/api';
import PerritosProvider from './providers/PerritosProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PrimeReactProvider>
      <PerritosProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </PerritosProvider>
    </PrimeReactProvider>
  </StrictMode>,
)
