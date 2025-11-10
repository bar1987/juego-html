import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  
  server: {
    port: 3000,
    strictPort: false, // Si el puerto 3000 está ocupado, intentará con otro
    open: true, // Abre automáticamente el navegador
    host: true, // Permite acceso desde la red local
  },

  preview: {
    port: 3000,
    strictPort: false,
    open: true,
  },

  resolve: {
    alias: {
      '@': '/src', // Permite importar con @/ en lugar de rutas relativas
    },
  },

  // Optimización para desarrollo
  optimizeDeps: {
    include: [], // Añade dependencias específicas si es necesario
  },
})