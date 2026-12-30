import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import { RepositoriesContext } from './application/repositories'
import { authRepository } from './data/authRepository'
import { storeRepository } from './data/storeRepository'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={new QueryClient()}>
      <RepositoriesContext value={{ auth: authRepository, store: storeRepository }}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </RepositoriesContext>
    </QueryClientProvider>
  </StrictMode>,
)
