import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { acar } from './src/dil/hash'

// src/dil/luget.json → hər dil üçün yığcam lüğət (açar = Azərbaycanca mətnin qısa kodu)
const LUGET = fileURLToPath(new URL('./src/dil/luget.json', import.meta.url))
const diller = (): Plugin => ({
  name: 'vot-dil',
  resolveId: (id) => (id.startsWith('virtual:dil/') ? `\0${id}` : undefined),
  load(id) {
    if (!id.startsWith('\0virtual:dil/')) return
    this.addWatchFile(LUGET)
    const n = id.endsWith('en') ? 1 : 2, h: Record<string, string> = {}, p: string[][] = [], mov: Record<string, string> = {}
    for (const s of JSON.parse(fs.readFileSync(LUGET, 'utf-8')) as string[][]) {
      if (/\{\d\}/.test(s[0])) { p.push([s[0], s[n]]); continue }
      const k = acar(s[0])
      if (mov[k] && mov[k] !== s[0]) throw new Error(`Lüğətdə açar toqquşması: ${mov[k]} / ${s[0]}`)
      mov[k] = s[0]; h[k] = s[n]
    }
    p.sort((a, b) => b[0].length - a[0].length)
    return `export default ${JSON.stringify({ h, p })}`
  },
})

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  build: { manifest: !isSsrBuild },
  plugins: [
    diller(),
    react({ jsxImportSource: 'vot-dil' }),
    tailwindcss(),
  ],
  resolve: { alias: {
    'vot-dil/jsx-runtime': fileURLToPath(new URL('./src/dil/jsx-runtime.ts', import.meta.url)),
    'vot-dil/jsx-dev-runtime': fileURLToPath(new URL('./src/dil/jsx-dev-runtime.ts', import.meta.url)),
  } },
}))
