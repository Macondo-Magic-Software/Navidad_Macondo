import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH lo define el flujo de despliegue: '/' con dominio propio, '/Navidad_Macondo/' en github.io.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  server: { port: 5173 },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom', 'react-helmet-async'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
