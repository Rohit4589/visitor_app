import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig({
  base: '/visitor_app/', // 👈 matches your repo name
  plugins: [react()],
})
