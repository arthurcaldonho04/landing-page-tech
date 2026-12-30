import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/jetbrains-mono/wght.css'
import App from './App'
import './index.css'

const root = document.getElementById('root')!
const app = <StrictMode><App /></StrictMode>

// Em produção o HTML já vem pronto do build; no "npm run dev" a página começa vazia.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
