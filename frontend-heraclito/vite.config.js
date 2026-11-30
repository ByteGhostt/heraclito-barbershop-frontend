// Configuración de Vite: herramienta que compila y sirve el proyecto React.
// La sección "test" configura Vitest para las pruebas unitarias de los componentes.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/tests/setup.js'
  }
});
