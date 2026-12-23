// Azərbaycanca mətnin qısa açarı (FNV-1a). Həm vite.config.ts (lüğəti yığanda), həm sayt eyni funksiyanı işlədir.
export const acar = (s: string) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) } return (h >>> 0).toString(36) }
