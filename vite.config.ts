import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// carrega a foto do produto em destaque junto com a página, sem esperar o JS
function preloadDestaque(): Plugin {
  return {
    name: 'preload-destaque',
    transformIndexHtml() {
      const dados = JSON.parse(readFileSync('src/dados/produtos.json', 'utf8'))
      const destaque =
        dados.produtos.find((p: { id: string }) => p.id === dados.destaque) ?? dados.produtos[0]
      if (!destaque) return []
      return [
        {
          tag: 'link',
          attrs: { rel: 'preload', as: 'image', href: destaque.img, fetchpriority: 'high' },
          injectTo: 'head',
        },
      ]
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadDestaque()],
})
