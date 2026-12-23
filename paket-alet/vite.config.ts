import { fileURLToPath } from 'node:url'
import { defineConfig, mergeConfig } from 'vite'
import esas from '../vite.config'

// Qiymət paneli + PDF şablonu. Sayta düşmür: npx vite build -c paket-alet/vite.config.ts
const kok = fileURLToPath(new URL('.', import.meta.url))
export default defineConfig((e) => mergeConfig((esas as (x: typeof e) => object)(e), { root: kok, base: './', publicDir: false, build: { outDir: `${kok}/dist`, emptyOutDir: true, manifest: false, assetsInlineLimit: 0 } }))
