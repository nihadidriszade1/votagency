// VOT şəhərinin canlı səhnəsi: bir şəkil + dərinlik/yol/su xəritələri, xalis WebGL (kitabxanasız).
const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'
const FS = `precision highp float;
uniform float uD;
uniform vec2 R,C,Z,M,L;uniform float T,P,uL,uF,uG;uniform vec3 K,H,S;uniform sampler2D A,B,G,V;
const vec3 cv=vec3(.604,.471,1.),co=vec3(.31,.847,.878),ct=vec3(1.,.541,.357),bg=vec3(.0902,.0824,.1647);
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.15;}
vec3 m1(vec2 q){return texture2D(B,vec2(clamp(q.x,.002,.998)*.5,q.y)).rgb;}
vec3 m2(vec2 q){return texture2D(B,vec2(.5+clamp(q.x,.002,.998)*.5,q.y)).rgb;}
vec3 dw(float x){float a=smoothstep(.36,.42,x),b=smoothstep(.61,.66,x);return vec3(1.-a,a*(1.-b),b);}
vec3 herf(vec2 q,float i,float cx,float up){vec2 s=vec2(.614*.5627,.614);vec2 l=(q-vec2(cx,.285+(1.-up)*.34))/s+.5;if(l.x<.004||l.x>.996||l.y<0.||l.y>1.)return vec3(0.);return texture2D(G,vec2((l.x+i)/3.,l.y)).rgb;}
vec4 ekran(vec2 q,vec2 tl,vec2 r,vec2 d,vec4 v){vec2 p=(q-tl)*vec2(1344.,756.);float det=r.x*d.y-r.y*d.x;vec2 u=vec2(p.x*d.y-p.y*d.x,r.x*p.y-r.y*p.x)/det;if(u.x<-.2||u.x>1.2||u.y<-.2||u.y>1.2)return vec4(0.);u=clamp(u,.01,.99);return vec4(texture2D(V,vec2(v.x+u.x*v.z,v.y+u.y*v.w)).rgb,1.);}
void main(){
 vec2 fc=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),w=(fc-C)/Z,sc=fc/R;
 vec2 o=M;vec2 q=w;for(int i=0;i<4;i++)q=w+o*(m1(q).r-.5);
 // robotun gözləri siçanı izləyir və qırpılır
 vec2 e=(q-vec2(.5655,.4655))*vec2(1344.,756.);float fz=smoothstep(1.,.35,length(e/vec2(24.,13.)));
 q+=-fz*L*vec2(4.,2.2)/vec2(1344.,756.);
 float bl=smoothstep(.965,1.,sin(T*1.3)*sin(T*.37+1.))*fz;q.y+=sign(e.y)*bl*7./756.;
 vec3 a=m1(q),b=m2(q);
 q+=b.r*vec2(sin(q.y*900.+T*1.6)*.0009,sin(q.x*420.+T*1.1)*.0011);
 vec4 c=vec4(0.);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)c=SEHER(q);
 vec3 D=dw(q.x);vec3 dc=cv*D.x+co*D.y+ct*D.z;float lum=dot(c.rgb,vec3(.3,.59,.11));
 // gecə: işıq yolla axıb çatanda yanır
 float gec=a.g+(fb(q*vec2(26.,15.))-.5)*.16*(1.-a.b);float lit=smoothstep(gec,gec+.09,P);
 vec3 dark=vec3(lum)*vec3(.13,.13,.21)+c.rgb*.05;
 vec3 x=mix(dark,c.rgb,lit);
 float cb=exp(-abs(P-a.g)*26.)*step(P,1.3);x+=(a.b*1.5+.18)*cb*mix(dc,vec3(1.),.35)*c.a;
 // yollarda axan enerji
 float on=smoothstep(1.05,1.35,P);float f1=fract(a.g*7.-T*.16),f2=fract(a.g*11.-T*.23+.4);float pl=(pow(f1,10.)*smoothstep(1.,.82,f1)+.6*pow(f2,14.)*smoothstep(1.,.82,f2))*1.7;
 float yo=(a.b+m1(q+vec2(.0022,0.)).b+m1(q-vec2(.0022,0.)).b+m1(q+vec2(0.,.0036)).b+m1(q-vec2(0.,.0036)).b)*.2;x+=yo*yo*pl*on*mix(dc,vec3(1.),.35)*.75*c.a;
 // Alov qüllələri: işıq şousu
 b.g*=1.-smoothstep(.34,.44,a.r);
 if(b.g>.01){float y=(.445-q.y)/.2;float f=fb(vec2(q.x*62.,q.y*26.+T*1.15))+.25*ns(vec2(q.x*150.,q.y*60.+T*2.4));float al=smoothstep(y*.95,y*.95+.28,f);float se=.62+.38*sin(q.y*756.*1.95);
  vec3 fc2=mix(mix(ct,vec3(1.,.86,.5),smoothstep(.35,.85,f-y*.4)),mix(co,vec3(.9,1.,1.),smoothstep(.4,.9,f-y*.4)),smoothstep(-.35,.35,sin(T*.42)));x=mix(x,x*.45+fc2*al*se*1.05,b.g*on*.8);}
 x+=b.r*pow(ns(vec2(q.x*260.,q.y*520.-T*.7)),6.)*dc*.9*on;
 // hədəf və xəritə nişanı döyünür
 vec2 hq=(q-vec2(.6577,.5013))*vec2(1344.,756.);float hr=length(hq);x+=ct*smoothstep(2.2,0.,abs(hr-fract(T*.45)*46.))*(1.-fract(T*.45))*on*.8*c.a;
 vec2 pq=(q-vec2(.8393,.4485))*vec2(1344.,1890.);float pr=length(pq);x+=ct*smoothstep(3.,0.,abs(pr-fract(T*.35)*44.))*(1.-fract(T*.35))*on*.9*c.a;
 // siçanın işığı, rayon fokusu
 vec2 cm=(fc-K.xy)/R.y;float cl=exp(-dot(cm,cm)*26.)*K.z;x+=(c.rgb*.38+dark*2.2*(1.-lit)+dc*.05*c.a)*cl;
 float fk=max(S.x,max(S.y,S.z)),hv=max(H.x,max(H.y,H.z));x*=1.-.42*fk*(1.-dot(D,S))-.35*hv*(1.-dot(D,H));x*=1.+.22*dot(D,H);
 // telefonda və açıq kinoda öz işlərimiz
 if(b.b>.01){vec4 v=ekran(q,vec2(.2895,.3664),vec2(31.8,-7.),vec2(1.4,75.5),vec4(.004,.01,.326,.98));v+=ekran(q,vec2(.3378,.5112),vec2(29.,13.5),vec2(.6,25.),vec4(.338,.06,.658,.88));x=mix(x,v.rgb*.8*lit*(1.-.35*fk*(1.-dot(D,S))),b.b*uL*v.a);}
 // arxa plan: ulduzlar, şəfəq, hərflər
 vec3 k=bg;vec2 hz=(w-vec2(.5,.42))*vec2(1.,.9);float gz=exp(-dot(hz,hz)*7.)*min(P,1.);vec3 wd=vec3(exp(-pow((w.x-.2)*4.2,2.)),exp(-pow((w.x-.5)*4.2,2.)),exp(-pow((w.x-.8)*4.2,2.)));k+=(cv*wd.x*.8+co*wd.y*.55+ct*wd.z*.6)*gz*.13;
 vec2 sq=(fc+vec2(M.x,M.y)*-900.)/3.2/max(1.,R.y/900.);vec2 si=floor(sq/9.);float sh=h1(si);vec2 sp=fract(sq/9.)-.5-(vec2(h1(si+3.),h1(si+9.))-.5)*.7;float yz=max(uG*step(abs(sc.x-.5),.34)*step(sc.y,.66),step(.33,sc.y)*step(sc.y,.7)*step(.17,abs(sc.x-.5)));if(R.x<R.y)yz=max(uG,step(sc.y,.32));k+=(1.-yz)*step(.955,sh)*smoothstep(.13,.02,length(sp))*(.35+.35*sin(T*(1.+sh*3.)+sh*90.))*smoothstep(.95,.3,sc.y);
 vec2 bd=w-vec2(.7455,.325);float ag=atan(-bd.y,bd.x),bs=1.9+.45*sin(T*.22);float ln=length(bd*vec2(1.,.5627));k+=ct*exp(-pow((ag-bs)*15.,2.))*exp(-ln*5.5)*on*.42*step(bd.y,.01);
 vec2 lq=w-o*.95;vec3 v1=herf(lq,0.,.235,S.x+uF),v2=herf(lq,1.,.4975,S.y+uF),v3=herf(lq,2.,.765,S.z+uF);
 float t1=clamp(S.x+uF,0.,1.),t2=clamp(S.y+uF,0.,1.),t3=clamp(S.z+uF,0.,1.);
 float gr=mix(1.12,.62,smoothstep(.12,.46,lq.y));
 k+=(cv*v1.g*t1+co*v2.g*t2+ct*v3.g*t3)*.5;
 k=mix(k,cv*gr+v1.b*.35,v1.r*t1);k=mix(k,co*gr+v2.b*.3,v2.r*t2);k=mix(k,ct*gr+v3.b*.3,v3.r*t3);
 vec3 r=k*(1.-c.a)+x;
 // hərfin işığı dağların üstünə düşür
 r+=(cv*D.x*t1+co*D.y*t2+ct*D.z*t3)*c.a*exp(-max(0.,q.y-.36)*16.)*lum*.5;
 // adanın altında duman
 float fg=smoothstep(.70,1.02,w.y+.10*fb(vec2(w.x*5.-T*.03,w.y*7.+T*.02)));r=mix(r,bg*1.05+dc*.035,fg*.93);
 r=mix(r,bg,smoothstep(.90,1.,sc.y));r+=(h1(fc+fract(T))-.5)/160.;
 gl_FragColor=vec4(r,1.);}`

export type Kadr = { ox: number; oy: number; W: number; H: number; s: [number, number, number]; h: [number, number, number]; f: number; g: number; par: [number, number]; bax: [number, number]; sican: [number, number, number]; guc: number; t: number }

const sekil = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => { i.decode().then(() => ok(i), () => ok(i)) }; i.onerror = no; i.src = src })

export async function seherQur(cv: HTMLCanvasElement, mob: boolean, video: HTMLVideoElement, dayan: () => boolean) {
  const ayar = { alpha: false, antialias: false, powerPreference: 'high-performance' } as const
  // WebGL2: şəhər kiçildiləndə hamar qalsın (mipmap); köhnə brauzerdə WebGL1 ilə eyni səhnə
  const gl2 = cv.getContext('webgl2', ayar) as WebGL2RenderingContext | null
  const gl = (gl2 ?? cv.getContext('webgl', ayar)) as WebGLRenderingContext | null
  if (!gl) return null
  const maks = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number
  const [a, b, g] = await Promise.all([sekil(!mob && maks >= 4096 ? '/seher/sehne-l.webp' : '/seher/sehne-m.webp'), sekil('/seher/xerite.webp'), sekil('/seher/herfler.webp')])
  if (dayan()) return null
  const pr = gl.createProgram()!
  for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) {
    const sh = gl.createShader(t)!
    const v2 = t === gl.VERTEX_SHADER ? '#version 300 es\n' + s.replace('attribute', 'in') : '#version 300 es\n' + s.replace('precision highp float;', 'precision highp float;out vec4 cix;\n#define texture2D texture\n#define SEHER(q) textureLod(A,q,uD)\n').replace('gl_FragColor', 'cix')
    gl.shaderSource(sh, gl2 ? v2 : s.replace('precision highp float;', 'precision highp float;\n#define SEHER(q) texture2D(A,q)\n')); gl.compileShader(sh); gl.attachShader(pr, sh)
  }
  gl.linkProgram(pr)
  // Şeyder arxa planda yığılır: hazır olana qədər səhifə sərbəst qalır, statik şəkil görünür
  const par = gl.getExtension('KHR_parallel_shader_compile')
  while (par && !gl.isContextLost() && !gl.getProgramParameter(pr, par.COMPLETION_STATUS_KHR)) { await new Promise((r) => setTimeout(r, 30)); if (dayan()) return null }
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn('Şəhər səhnəsi:', gl.getProgramInfoLog(pr)); return null }
  gl.useProgram(pr)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const al = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0)
  const u = (n: string) => gl.getUniformLocation(pr, n)
  const U = Object.fromEntries(['R', 'C', 'Z', 'M', 'L', 'T', 'P', 'uL', 'uF', 'uG', 'uD', 'K', 'H', 'S'].map((n) => [n, u(n)]))
  const tx: WebGLTexture[] = []
  const tek = (n: number, ad: string, m: TexImageSource | null) => {
    gl.activeTexture(gl.TEXTURE0 + n); const x = gl.createTexture()!; tx.push(x); gl.bindTexture(gl.TEXTURE_2D, x)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, n === 0)
    if (m) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m)
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]))
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v)
    if (gl2 && n === 0) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR) }
    gl.uniform1i(u(ad), n)
  }
  tek(0, 'A', a); tek(1, 'B', b); tek(2, 'G', g); tek(3, 'V', null)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
  let ekran = 0, son = -1
  return {
    ciz(k: Kadr, dpr: number) {
      const w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr)
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h) }
      if (video.readyState >= 2 && video.currentTime !== son) { son = video.currentTime; gl.activeTexture(gl.TEXTURE3); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video); ekran = Math.min(1, ekran + 0.05) }
      gl.uniform2f(U.R, w, h); gl.uniform2f(U.C, k.ox * dpr, k.oy * dpr); gl.uniform2f(U.Z, k.W * dpr, k.H * dpr)
      gl.uniform2f(U.M, ...k.par); gl.uniform2f(U.L, ...k.bax); gl.uniform1f(U.T, k.t); gl.uniform1f(U.P, k.guc)
      gl.uniform1f(U.uL, ekran); gl.uniform1f(U.uF, k.f); gl.uniform1f(U.uG, k.g); gl.uniform1f(U.uD, Math.max(0, Math.log2(a.naturalWidth / (k.W * dpr)) - 0.3)); gl.uniform3f(U.K, k.sican[0] * dpr, k.sican[1] * dpr, k.sican[2])
      gl.uniform3f(U.H, ...k.h); gl.uniform3f(U.S, ...k.s)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    sil() { tx.forEach((x) => gl.deleteTexture(x)); gl.deleteProgram(pr) },
  }
}
