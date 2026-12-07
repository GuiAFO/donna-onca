import { defineConfig } from 'vitest/config'

// Config própria do Vitest (separada do vite.config.ts): as funções testadas
// são TypeScript puro, sem DOM nem variáveis de ambiente, então rodam no
// ambiente "node" — mais rápido e sem precisar de jsdom.
export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
