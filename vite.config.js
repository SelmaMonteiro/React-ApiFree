import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Caminho base para GitHub Pages: https://<usuario>.github.io/<repo>/
  base: '/React-ApiFree_Feedback_Deploy/',
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
})
