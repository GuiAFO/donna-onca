import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// base precisa bater com o nome do repositório no GitHub Pages:
// https://<usuario>.github.io/donna-onca/
//
// __BUILD_ID__: id único por build. Vai embutido no app E num version.json
// servido junto. O app compara os dois ao abrir; se diferem, o aparelho está
// com uma versão antiga em cache e recarrega (ver src/lib/versao.ts).
const buildId = Date.now().toString(36)

function arquivoDeVersao(): Plugin {
  return {
    name: 'donna-onca-version',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify({ id: buildId }),
      })
    },
  }
}

export default defineConfig({
  base: '/donna-onca/',
  define: { __BUILD_ID__: JSON.stringify(buildId) },
  plugins: [react(), arquivoDeVersao()],
})
