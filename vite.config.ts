import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    /*
     * Escuchar en todas las interfaces y no solo en localhost, para abrir el
     * sitio desde el celular por la IP de la red local. Es lo que hace falta
     * para probar de verdad lo táctil: la pantalla se simula en el navegador,
     * el pulgar no.
     *
     * `preview` hereda este valor, así que el build también se puede probar
     * desde el celular.
     *
     * Solo afecta al desarrollo: en Vercel sirve el build y esto no se usa.
     * Mientras el servidor esté encendido, cualquiera en esa red puede abrirlo,
     * así que no lo dejes corriendo en una red que no sea tuya.
     */
    host: true,
  },
  test: {
    // Solo lógica pura por ahora: nada de DOM, así que no hace falta jsdom.
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
