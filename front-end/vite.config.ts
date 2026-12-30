import { existsSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // A CSP só aceita fontes do próprio site, então nada de embutir arquivos como data:
  build: { assetsInlineLimit: 0 },
  define: {
    // O botão "Baixar currículo" só aparece quando public/curriculo.pdf existe.
    __HAS_RESUME__: JSON.stringify(existsSync(new URL('./public/curriculo.pdf', import.meta.url))),
  },
})
