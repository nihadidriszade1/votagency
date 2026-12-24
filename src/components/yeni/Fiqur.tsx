import { useEffect, useRef } from 'react'

// Canlı fiqur: Blender-də render olunmuş 4 saniyəlik təkrarlanan hərəkət (public/seher/g/<ad>.mp4: üst yarı rəng, alt yarı şəffaflıq; <ad>-k kiçik ölçü).
// Fiqur dəyişəndə qovluğun adını da dəyişin ki, köhnəsi brauzer yaddaşında qalmasın.
// Bir WebGL konteksti bütün fiqurları çəkir; görünməyən fiqurun videosu dayanır. Video oynamasa, şəkil qalır.
const CANLI = new Set(['qunduz', 'aspaz', 'hekim', 'muhendis', 'otel', 'muellim', 'seher', 'ahtapot', 'tovuz', 'pisik', 'tulku', 'it', 'tutuqusu', 'buqelemun', 'ai', 'b2a', 'crm', 'erp', 'anbar', 'muhasib', 'novbe', 'catbot', 'magaza', 'marketinq', 'analitika', 'sayt', 'sistem', 'beledci', 'p-xoruz', 'p-dovsan', 'p-beber', 'p-at', 'p-bayqus'])
const VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'
const FS = 'precision mediump float;varying vec2 v;uniform sampler2D S;void main(){vec3 c=texture2D(S,vec2(v.x,v.y*.498+.001)).rgb;float m=clamp((texture2D(S,vec2(v.x,v.y*.498+.501)).r-.03)*1.06,0.,1.);gl_FragColor=vec4(min(c,vec3(m)),m);}'
type Film = { v: HTMLVideoElement; tx: WebGLTexture; hazir: boolean; t: number }
type Can = { cv: HTMLCanvasElement; ctx: CanvasRenderingContext2D; f: Film; gor: boolean; cek?: boolean }
let M: { gl: WebGLRenderingContext; cv: HTMLCanvasElement } | null | undefined
const filmler = new Map<string, Film>(), hami = new Set<Can>()
let raf = 0, son = 0
function qur() {
  if (M !== undefined) return M
  const cv = document.createElement('canvas'); cv.width = cv.height = 900
  const gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true })
  if (!gl) return (M = null)
  const pr = gl.createProgram()!
  for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) { const x = gl.createShader(t)!; gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(pr, x) }
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return (M = null)
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const al = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0)
  return (M = { gl, cv })
}
function filmAl(n: string) {
  let f = filmler.get(n)
  if (f) return f
  const { gl } = M!, v = document.createElement('video'), tx = gl.createTexture()!
  v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.src = `/seher/g/${n}.mp4`
  gl.bindTexture(gl.TEXTURE_2D, tx)
  for (const [k, q] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, q)
  f = { v, tx, hazir: false, t: -1 }; filmler.set(n, f)
  return f
}
function ciz(now: number) {
  raf = 0
  if (now - son >= 38 && M) {
    son = now
    const { gl, cv } = M
    for (const c of hami) {
      const { v, tx } = c.f
      if (!c.gor || v.readyState < 2 || (v.paused && c.cek)) continue
      const q = v.videoWidth / (v.videoHeight / 2), dpr = Math.min(devicePixelRatio || 1, 2), bw = c.cv.clientWidth * dpr, bh = c.cv.clientHeight * dpr
      if (!bw || !bh) continue
      const w = Math.min(900, Math.round(Math.min(bw, bh * q))), h = Math.min(900, Math.round(w / q)), W = Math.round(bw), H = Math.round(bh)
      if (c.cv.width !== W || c.cv.height !== H) { c.cv.width = W; c.cv.height = H }
      gl.bindTexture(gl.TEXTURE_2D, tx)
      if (c.f.t !== v.currentTime) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, v); c.f.t = v.currentTime }
      gl.viewport(0, 0, w, h); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3)
      const e = Math.min(bw, bh * q), y = e / q
      c.ctx.clearRect(0, 0, W, H); c.ctx.drawImage(cv, 0, cv.height - h, w, h, (W - e) / 2, H - y, e, y)
      if (!c.cek) { c.cek = true; c.cv.parentElement!.dataset.canli = '1' }
    }
  }
  if ([...hami].some((c) => c.gor)) raf = requestAnimationFrame(ciz)
}
const film = (f: Film) => { if ([...hami].some((c) => c.f === f && c.gor)) f.v.play().catch(() => {}); else f.v.pause() }

export function Fiqur({ n, src, alt = '' }: { n: string; src?: string; alt?: string }) {
  const kok = useRef<HTMLSpanElement>(null)
  const canli = !src && CANLI.has(n)
  useEffect(() => {
    const el = kok.current!, cv = el.querySelector('canvas')
    const sb = (navigator as unknown as { connection?: { saveData?: boolean } }).connection
    if (!cv || !canli || sb?.saveData || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let c: Can | null = null
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !c && qur()) { const ctx = cv.getContext('2d'); if (ctx) { c = { cv, ctx, f: filmAl(Math.max(cv.clientWidth, cv.clientHeight) * Math.min(devicePixelRatio || 1, 2) <= 460 ? `${n}-k` : n), gor: true }; hami.add(c) } }
      if (!c) return
      c.gor = e.isIntersecting; film(c.f)
      if (c.gor && !raf) raf = requestAnimationFrame(ciz)
    }, { rootMargin: '60px' })
    io.observe(el)
    return () => { io.disconnect(); if (c) { hami.delete(c); film(c.f) } delete el.dataset.canli }
  }, [n, canli])
  return <span className="s-fiqur" ref={kok}><img src={src ?? (canli ? `/seher/g/${n}.webp` : `/seher/r/${n}.webp`)} srcSet={canli ? `/seher/g/${n}-k.webp 380w, /seher/g/${n}.webp 760w` : undefined} sizes={canli ? '(max-width: 760px) 120px, 340px' : undefined} alt={alt} loading="lazy" />{canli && <canvas aria-hidden="true" />}</span>
}
