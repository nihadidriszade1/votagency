import { useEffect, useRef } from 'react'

// Canlı fiqur: bir şəkil + "oynaqlar". Şəkil WebGL-də əyilir (əl yellənir, baş tərpənir, bədən nəfəs alır), ayaqlar yerində qalır.
// oynaq = [dönmə nöqtəsi x,y, mərkəz x,y, radius, bucaq, sürət]; hamısı şəklin 0..1 ölçüsündə.
type O = [number, number, number, number, number, number, number]
const BAS: O = [0.5, 0.46, 0.5, 0.22, 0.34, 0.05, 1.5]
const SOL: O = [0.32, 0.6, 0.08, 0.52, 0.24, 0.16, 2.6], SAG: O = [0.68, 0.6, 0.92, 0.52, 0.24, -0.16, 2.3]
const OYNAQ: Record<string, O[]> = {
  muhendis: [[0.45, 0.42, 0.42, 0.18, 0.3, 0.05, 1.5], [0.6, 0.58, 0.9, 0.3, 0.32, 0.08, 2.4]],
  hekim: [[0.5, 0.36, 0.48, 0.17, 0.3, 0.05, 1.4], [0.68, 0.52, 0.9, 0.41, 0.2, 0.22, 2.7], [0.3, 0.12, 0.1, 0.24, 0.22, 0.12, 2.1]],
  otel: [[0.6, 0.38, 0.5, 0.17, 0.28, 0.06, 1.5], [0.34, 0.38, 0.14, 0.47, 0.22, 0.13, 7], [0.57, 0.6, 0.57, 0.74, 0.14, 0.25, 3.2]],
  aspaz: [[0.32, 0.46, 0.28, 0.22, 0.3, 0.06, 1.7], [0.68, 0.58, 0.82, 0.32, 0.32, 0.08, 2.1]],
  muellim: [[0.5, 0.37, 0.45, 0.2, 0.34, 0.04, 1.4], [0.72, 0.5, 0.9, 0.36, 0.2, 0.2, 3.1]],
  seher: [[0.7, 0.36, 0.7, 0.16, 0.24, 0.05, 1.3], [0.42, 0.55, 0.2, 0.33, 0.32, 0.07, 1.9]],
  qunduz: [[0.42, 0.5, 0.35, 0.25, 0.28, 0.05, 1.6], [0.5, 0.62, 0.7, 0.4, 0.24, 0.2, 5], [0.24, 0.76, 0.08, 0.66, 0.2, 0.2, 2.6]],
  tutuqusu: [[0.42, 0.46, 0.44, 0.25, 0.25, 0.08, 2.8], [0.62, 0.56, 0.86, 0.6, 0.24, 0.2, 3.4], [0.8, 0.5, 0.84, 0.16, 0.26, 0.07, 1.7]],
  ahtapot: [[0.32, 0.62, 0.1, 0.24, 0.3, 0.12, 1.9], [0.68, 0.62, 0.9, 0.24, 0.3, -0.12, 2.1], [0.3, 0.7, 0.12, 0.84, 0.2, 0.14, 2.4], [0.7, 0.7, 0.88, 0.84, 0.2, -0.14, 2.2]],
  tovuz: [[0.62, 0.46, 0.66, 0.2, 0.22, 0.08, 1.8], [0.74, 0.62, 0.93, 0.36, 0.26, 0.1, 2.2], [0.46, 0.76, 0.18, 0.45, 0.42, 0.07, 1.5], [0.62, 0.8, 0.74, 0.92, 0.14, 0.18, 3]],
  pisik: [[0.45, 0.42, 0.45, 0.22, 0.26, 0.05, 1.6], [0.26, 0.44, 0.1, 0.27, 0.17, 0.3, 4.2], [0.62, 0.42, 0.84, 0.24, 0.24, 0.09, 2.6], [0.2, 0.66, 0.05, 0.5, 0.18, 0.2, 2.2]],
  tulku: [[0.44, 0.42, 0.36, 0.24, 0.24, 0.05, 1.5], [0.32, 0.74, 0.1, 0.66, 0.24, 0.2, 2.8], [0.52, 0.5, 0.64, 0.35, 0.3, 0.03, 2]],
  it: [[0.48, 0.55, 0.56, 0.3, 0.3, 0.06, 1.9], [0.17, 0.62, 0.05, 0.36, 0.26, 0.3, 7], [0.72, 0.76, 0.9, 0.35, 0.28, 0.12, 2.1]],
  buqelemun: [[0.52, 0.42, 0.48, 0.2, 0.3, 0.05, 1.5], [0.16, 0.56, 0.06, 0.24, 0.3, 0.12, 2.6], [0.72, 0.8, 0.92, 0.64, 0.24, 0.13, 1.8]],
  crm: [BAS, SOL, SAG, [0.5, 0.5, 0.5, 0.02, 0.2, 0.08, 1.2]], erp: [BAS, [0.4, 0.55, 0.12, 0.35, 0.3, 0.12, 2.8], SAG],
  anbar: [[0.35, 0.85, 0.25, 0.2, 0.42, 0.05, 2.2], [0.7, 0.5, 0.7, 0.25, 0.28, 0.05, 1.5]], muhasib: [BAS, [0.62, 0.5, 0.8, 0.3, 0.26, 0.15, 2.7]],
  novbe: [BAS, [0.25, 0.9, 0.2, 0.55, 0.3, 0.06, 9], [0.7, 0.55, 0.88, 0.6, 0.22, 0.1, 2]], catbot: [BAS, [0.4, 0.6, 0.12, 0.35, 0.28, 0.1, 2], [0.6, 0.6, 0.88, 0.3, 0.28, -0.1, 2.3], [0.5, 0.7, 0.75, 0.85, 0.2, 0.08, 1.7]],
  magaza: [[0.45, 0.4, 0.45, 0.16, 0.26, 0.06, 2], [0.3, 0.4, 0.1, 0.3, 0.2, 0.25, 4], [0.6, 0.35, 0.84, 0.2, 0.2, -0.25, 4]],
  marketinq: [[0.4, 0.55, 0.35, 0.3, 0.3, 0.05, 2], [0.45, 0.45, 0.75, 0.22, 0.32, 0.07, 6]], analitika: [[0.35, 0.36, 0.33, 0.16, 0.24, 0.06, 1.6], [0.6, 0.34, 0.8, 0.1, 0.24, 0.16, 3]],
  'p-xoruz': [[0.5, 0.42, 0.52, 0.2, 0.24, 0.06, 2.4], [0.66, 0.4, 0.88, 0.18, 0.22, 0.1, 3], [0.42, 0.45, 0.16, 0.38, 0.24, 0.08, 1.9]],
  'p-dovsan': [[0.5, 0.34, 0.33, 0.12, 0.24, 0.1, 4.2], [0.68, 0.36, 0.88, 0.17, 0.22, 0.09, 3.2], [0.3, 0.55, 0.22, 0.38, 0.2, 0.05, 6]],
  'p-beber': [[0.5, 0.32, 0.5, 0.14, 0.24, 0.05, 1.4], [0.72, 0.4, 0.86, 0.18, 0.2, 0.09, 2.1], [0.74, 0.56, 0.9, 0.52, 0.16, 0.14, 2.6]],
  'p-at': [[0.5, 0.36, 0.48, 0.17, 0.2, 0.05, 1.5], [0.42, 0.34, 0.28, 0.17, 0.2, 0.1, 2.4], [0.6, 0.36, 0.76, 0.36, 0.18, 0.08, 2]],
  'p-bayqus': [[0.45, 0.42, 0.45, 0.27, 0.2, 0.05, 1.6], [0.62, 0.5, 0.88, 0.42, 0.22, 0.14, 2.5]],
  sayt: [[0.75, 0.55, 0.74, 0.25, 0.26, 0.06, 1.6], [0.72, 0.75, 0.55, 0.52, 0.22, 0.12, 3]], ai: [[0.7, 0.5, 0.7, 0.25, 0.28, 0.05, 1.4], [0.35, 0.62, 0.2, 0.2, 0.32, 0.09, 1.8]],
  b2a: [[0.3, 0.55, 0.24, 0.26, 0.24, 0.07, 1.8], [0.7, 0.55, 0.76, 0.26, 0.24, -0.07, 1.8]], robot: [BAS, SOL, SAG],
}
const VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'
const FS = `precision highp float;varying vec2 v;uniform sampler2D S;uniform float T,E,Q;uniform vec4 A[4];uniform vec3 B[4];
void main(){vec2 p=(v-vec2(.5,1.))/vec2(.86,.9)+vec2(.5,1.);p.x*=Q;
 p.y=1.-(1.-p.y)*(1.-.012*E*sin(T*1.9));float up=1.-p.y;p.x-=pow(max(up,0.),1.6)*.022*E*sin(T*1.25);
 for(int i=0;i<4;i++){vec2 o=vec2(A[i].x*Q,A[i].y),c=vec2(A[i].z*Q,A[i].w);float w=smoothstep(B[i].x,B[i].x*.3,distance(p,c));float g=-B[i].y*E*w*sin(T*B[i].z+float(i)*1.7);float s=sin(g),k=cos(g);vec2 d=p-o;p=o+vec2(d.x*k-d.y*s,d.x*s+d.y*k);}
 p.x/=Q;vec4 rg=texture2D(S,p,-.4);if(p.x<0.||p.x>1.||p.y<0.||p.y>1.){gl_FragColor=vec4(0.);return;}gl_FragColor=rg;}`
type Can = { cv: HTMLCanvasElement; ctx: CanvasRenderingContext2D; tx: WebGLTexture; q: number; ad: string; gor: boolean; e: number; h: boolean; f: number; cek?: boolean }
let M: { iki: boolean; gl: WebGLRenderingContext; cv: HTMLCanvasElement; u: Record<string, WebGLUniformLocation | null> } | null | undefined
const hami = new Set<Can>()
const OLCU = 1300
let raf = 0, son = 0
function qur() {
  if (M !== undefined) return M
  const cv = document.createElement('canvas'); cv.width = cv.height = OLCU
  const ayar = { premultipliedAlpha: true, alpha: true }
  const gl2 = cv.getContext('webgl2', ayar)
  const gl = (gl2 ?? cv.getContext('webgl', ayar)) as WebGLRenderingContext | null
  if (!gl) return (M = null)
  const pr = gl.createProgram()!
  for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) { const x = gl.createShader(t)!; gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(pr, x) }
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return (M = null)
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const al = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
  return (M = { iki: !!gl2, gl, cv, u: Object.fromEntries(['T', 'E', 'Q', 'A', 'B'].map((n) => [n, gl.getUniformLocation(pr, n)])) })
}
function ciz(now: number) {
  raf = 0
  if (now - son >= 30 && M) {
    son = now
    const { gl, cv, u } = M
    for (const c of hami) {
      if (!c.gor) continue
      const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.min(OLCU, Math.round(c.cv.clientWidth * dpr)), h = Math.min(OLCU, Math.round(c.cv.clientHeight * dpr))
      if (!w || !h) continue
      if (c.cv.width !== w || c.cv.height !== h) { c.cv.width = w; c.cv.height = h }
      c.e += ((c.h ? 2.1 : 1) - c.e) * 0.12
      // fiqur qutuya "contain" kimi, ayaqları aşağıda oturur
      const r = c.q * 0.95, fw = Math.floor(Math.min(w, h * r)), fh = Math.min(h, Math.floor(fw / r))
      gl.clear(gl.COLOR_BUFFER_BIT); gl.viewport(0, 0, fw, fh); gl.bindTexture(gl.TEXTURE_2D, c.tx)
      const o = [...(OYNAQ[c.ad] ?? [BAS])]; while (o.length < 4) o.push([0, 0, 0, 0, 0.001, 0, 0])
      gl.uniform1f(u.T, now / 1000 + c.f); gl.uniform1f(u.E, c.e); gl.uniform1f(u.Q, c.q)
      gl.uniform4fv(u.A, o.flatMap((x) => x.slice(0, 4))); gl.uniform3fv(u.B, o.flatMap((x) => x.slice(4)))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      c.ctx.clearRect(0, 0, w, h); c.ctx.drawImage(cv, 0, cv.height - fh, fw, fh, Math.round((w - fw) / 2), h - fh, fw, fh)
      if (!c.cek) { c.cek = true; c.cv.parentElement!.dataset.canli = '1' } // şəkil yalnız ilk kadr çəkiləndən sonra gizlənir
    }
  }
  if ([...hami].some((c) => c.gor)) raf = requestAnimationFrame(ciz)
}
const oyat = () => { if (!raf) raf = requestAnimationFrame(ciz) }

export function Fiqur({ n, src, alt = '' }: { n: string; src?: string; alt?: string }) {
  const kok = useRef<HTMLSpanElement>(null)
  const yol = src ?? `/seher/r/${n}.webp`
  useEffect(() => {
    const el = kok.current!, cv = el.querySelector('canvas')!, im = el.querySelector('img')!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let c: Can | null = null, oldu = false, gor = false
    const bas = async () => {
      const m = qur(), ctx = cv.getContext('2d')
      if (!m || !ctx) return
      try { await im.decode() } catch { return }
      if (oldu || c) return
      const { gl } = m, tx = gl.createTexture()!
      gl.bindTexture(gl.TEXTURE_2D, tx); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im)
      for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, m.iki ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v)
      if (m.iki) gl.generateMipmap(gl.TEXTURE_2D)
      c = { cv, ctx, tx, q: im.naturalWidth / im.naturalHeight, ad: n, gor, e: 1, h: false, f: (n.charCodeAt(0) * 7 + n.length * 3) % 11 }
      hami.add(c); oyat()
    }
    const ev = el.closest('a,button,[data-fiqur]') ?? el
    const gir = () => { if (c) c.h = true }, cix = () => { if (c) c.h = false }
    const io = new IntersectionObserver(([e]) => { gor = e.isIntersecting; if (c) c.gor = gor; if (gor) { if (!c) bas(); else oyat() } }, { rootMargin: '120px' })
    io.observe(el); ev.addEventListener('pointerenter', gir); ev.addEventListener('pointerleave', cix)
    return () => { oldu = true; io.disconnect(); ev.removeEventListener('pointerenter', gir); ev.removeEventListener('pointerleave', cix); if (c) { hami.delete(c); M?.gl.deleteTexture(c.tx) } delete el.dataset.canli }
  }, [n, yol])
  return <span className="s-fiqur" ref={kok}><img src={yol} alt={alt} loading="lazy" /><canvas aria-hidden="true" /></span>
}
