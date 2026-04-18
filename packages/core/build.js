import { defineConfig, build } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import dts from 'vite-plugin-dts'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const buildComponents = () => {
  build(
    defineConfig({
      plugins: [
        vue(),
        vueJsx(),
        dts({
          tsconfigPath: '../../tsconfig.build.json',
          outDir: 'dist/es/types',
        }),
      ],
      build: {
        outDir: 'dist/es',
        lib: {
          entry: path.resolve(__dirname, 'index.ts'),
          name: 'VibeUI',
          fileName: 'index',
          formats: ['es'],
        },
      },
    }),
  )
}

buildComponents()
