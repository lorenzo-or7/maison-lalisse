import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativa: funciona na raiz do domínio ou em subpasta (GitHub Pages)
export default defineConfig({ base: './', plugins: [react()] })
