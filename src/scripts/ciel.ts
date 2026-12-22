/**
 * La voûte : un seul triangle WebGL fixe derrière la page.
 *
 * Chaque [data-ciel] décrit la couleur du ciel sur sa zone ; la limite entre deux zones est
 * dessinée à sa vraie position à l'écran, donc un texte reste toujours sur la couleur pour
 * laquelle son contraste a été vérifié. Chaque [data-astre] est un emplacement vide de la mise
 * en page : l'astre y est peint et défile avec elle.
 *
 * Sans WebGL, les dégradés CSS des sections prennent le relais.
 */
import type { Astre, Ciel, FormeAstre } from '../data/types.ts';

const FORMES: Record<FormeAstre, number> = {
  soleil: 0,
  lampadaire: 1,
  neon: 2,
  piece: 3,
  lunettes: 4,
  planete: 5,
  point: 6,
  anneau: 7,
  brume: 8,
  jumeaux: 9,
};

const VERTEX = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uR;uniform float uT,uBord,uDoux;
uniform vec3 uA[3],uB[3],uAc[2],uBc[2];
uniform vec4 uM;            // coupeA, coupeB, etoilesA, etoilesB
uniform vec4 uO[2];         // x, y, rayon, présence
uniform vec2 uK[2];         // forme, avancée
uniform vec3 uOc[2],uOh[2];
uniform float uPx;

float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*bruit(p);p=p*2.03+17.1;a*=.5;}return v;}
vec3 degrade(vec3 a,vec3 b,vec3 c,float y){return y<.5?mix(a,b,smoothstep(0.,.5,y)):mix(b,c,smoothstep(.5,1.,y));}

vec3 etoiles(vec2 px,float n){
  vec2 g=px/(46.*uPx);vec2 i=floor(g);float r=h21(i);
  vec2 c=vec2(h21(i+3.1),h21(i+7.7))*.7+.15;
  float d=length(fract(g)-c)*46.;
  float s=smoothstep(1.5,0.,d)*step(.62,r)*(.55+.45*sin(uT*(.4+r)+r*40.));
  return vec3(s*n);
}

vec3 astre(vec3 fond,vec2 px,vec4 o,vec2 k,vec3 c,vec3 h){
  float r=o.z,a=o.w,f=k.x,av=k.y;
  if(a<.004||r<.5)return fond;
  vec2 q=(px-o.xy)/r;float d=length(q);float e=1.5/r;
  if(d>14.)return fond;
  if(f<.5){                                            // soleil couchant
    float g=exp(-max(d-1.,0.)*.95);
    fond=mix(fond,h,g*.72*a);
    fond=mix(fond,mix(h,c,smoothstep(1.,-.7,q.y)),smoothstep(1.+e,1.-e,d)*a);
  }else if(f<1.5){                                     // lampadaire au sodium
    float cone=smoothstep(.75,.0,abs(q.x)/(q.y+1.6))*smoothstep(-.4,1.,q.y)*exp(-q.y*.2);
    fond+=h*(exp(-d*.62)*.75+cone*.17)*a;
    fond=mix(fond,c,smoothstep(1.,.2,length(q*vec2(.55,1.6)))*a);
  }else if(f<2.5){                                     // néon circulaire
    float t=abs(d-.84);
    float vac=.88+.12*step(.06,fract(sin(floor(uT*9.))*43.7));
    fond=mix(fond,h,exp(-t*3.2)*.75*a*vac);
    fond=mix(fond,vec3(1.),smoothstep(.085,.05,t)*a);
  }else if(f<3.5){                                     // pièce : une pulsation
    float b=pow(abs(sin(uT*1.7)),14.)+.6*pow(abs(sin(uT*1.7-.5)),18.);
    fond=mix(fond,h,exp(-max(d-.55-b*.1,0.)*1.5)*(.42+b*.16)*a);
  }else if(f<4.5){                                     // deux verres, une monture
    vec2 v=vec2(abs(q.x)-1.18,q.y+.04*abs(q.x));
    v.x*=.96;float sd=pow(pow(abs(v.x),3.2)+pow(abs(v.y*1.12),3.2),1./3.2)-.92;
    fond=mix(fond,h,exp(-max(sd,0.)*2.4)*.22*a);
    vec3 verre=mix(c,vec3(1.),.4);
    fond=mix(fond,verre,smoothstep(e,-e,sd)*a);
    float m=abs(sd-.02)-.085;
    float pont=max(abs(q.x)-.3,abs(q.y+.42)-.075);
    float br=max(abs(abs(q.x)-2.32)-.2,abs(q.y+.42)-.08);
    float t1=max(abs(v.x+v.y*.9+.18)-.035,abs(v.x-v.y*.9)-.34);
    float t2=max(abs(v.x+v.y*.9-.14)-.035,abs(v.x-v.y*.9)-.22);
    fond=mix(fond,vec3(.06,.01,.05),smoothstep(e,-e,min(t1,t2))*a);
    fond=mix(fond,h,smoothstep(e,-e,min(m,min(pont,br)))*a);
  }else if(f<5.5){                                     // la Terre dans un verre fumé
    float dedans=smoothstep(1.+e,1.-e,d);
    fond=mix(fond,h,exp(-max(d-1.,0.)*3.)*.55*a);
    vec2 t=q-vec2(.25,2.55-av*.25);float dt=length(t)-2.35;
    vec3 v=mix(c,c*1.7+vec3(.25,.02,.12),smoothstep(-1.,.6,q.y));
    v+=vec3(1.,.72,.5)*exp(-max(dt,0.)*5.)*.75;
    float n=fbm(t*vec2(3.2,7.)+vec2(uT*.012,0.));
    vec3 terre=mix(vec3(.16,.33,.72),vec3(.95,.96,1.),smoothstep(.36,.66,n));
    terre=mix(terre,vec3(1.,.86,.75),exp(dt*7.)*.8);
    v=mix(v,terre,smoothstep(e,-e,dt));
    float s=exp(-length(q-vec2(.42,.28))*7.);
    v+=vec3(1.,.85,.6)*s*1.3;
    fond=mix(fond,v,dedans*a);
    fond=mix(fond,vec3(1.,.86,.8),smoothstep(.05+e,.03,abs(d-1.))*a);
  }else if(f<6.5){                                     // un point, rien d'autre
    fond+=h*exp(-d*.7)*.55*a;fond=mix(fond,c,smoothstep(1.,.6,d)*a);
  }else if(f<7.5){                                     // l'anneau de Deux frères
    float ang=atan(q.y,q.x)/6.2832+.5;
    float ouvert=smoothstep(0.,.02,av*1.04-abs(fract(ang+.75)-.5)*2.);
    float t=abs(d-1.);
    float n=fbm(q*2.2+uT*.05);
    fond=mix(fond,h,exp(-t*6.)*(.55+.35*n)*a*ouvert);
    fond=mix(fond,h,smoothstep(1.,.2,d)*.22*a);
    fond=mix(fond,vec3(1.),smoothstep(.016+e,.010,t)*a*ouvert);
  }else if(f<8.5){                                     // soleil voilé et arc-en-ciel
    float n=fbm(q*.9+uT*.02);
    fond=mix(fond,h,exp(-d*.62)*(.75+.3*n)*a);
    fond=mix(fond,c,smoothstep(1.15,.45,d)*a);
    vec2 v=q-vec2(-.4,7.2);float rr=length(v);float b=(rr-7.6)/.95;
    if(b>0.&&b<1.){
      vec3 arc=.5+.5*cos(6.2832*(b*.78+vec3(.52,.18,.86)));
      float mm=smoothstep(0.,.25,b)*smoothstep(1.,.75,b)*smoothstep(.4,2.4,v.x*.5)*smoothstep(-.2,2.,-v.y);
      fond=mix(fond,mix(fond,arc,.75),mm*.55*a*smoothstep(.0,.8,av));
    }
  }else{                                               // deux étoiles, côte à côte
    for(int i=0;i<2;i++){
      vec2 p=q-(i==0?vec2(-1.5,.3):vec2(1.5,-.3));float l=length(p);
      float rayon=exp(-abs(p.x)*9.)*exp(-abs(p.y)*.75)+exp(-abs(p.y)*9.)*exp(-abs(p.x)*.75);
      fond+=h*(exp(-l*1.15)*.5+rayon*.55)*a;fond=mix(fond,c,smoothstep(.34,.2,l)*a);
    }
  }
  return fond;
}

void main(){
  vec2 px=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y);
  vec2 uv=px/uR;
  float n=fbm(vec2(uv.x*2.2*uR.x/uR.y,uv.y*3.4)+vec2(uT*.018,uT*.006));
  float onde=(n-.5);
  float y=clamp(uv.y+onde*.16,0.,1.);
  vec3 a=degrade(uA[0],uA[1],uA[2],y),b=degrade(uB[0],uB[1],uB[2],y);
  float x=smoothstep(.5-.7/uR.x,.5+.7/uR.x,uv.x);
  a=mix(a,mix(uAc[0],uAc[1],x),uM.x);b=mix(b,mix(uBc[0],uBc[1],x),uM.y);
  float m=smoothstep(uBord-uDoux,uBord+uDoux,px.y+onde*uDoux*1.1);
  vec3 c=mix(a,b,m);
  float et=mix(uM.z,uM.w,m);
  if(et>.01)c+=etoiles(px,et)*smoothstep(1.,.25,uv.y);
  c=astre(c,px,uO[0],uK[0],uOc[0],uOh[0]);
  c=astre(c,px,uO[1],uK[1],uOc[1],uOh[1]);
  c+=(h21(px+fract(uT)*71.)-.5)*.045;
  gl_FragColor=vec4(c,1.);
}`;

type Trio = [number, number, number];
const rvb = (h: string): Trio => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as Trio;

interface Zone {
  haut: number;
  tons: number[];
  coupe: number[];
  aCoupe: number;
  etoiles: number;
}
interface Ancre {
  x: number;
  y: number;
  r: number;
  /** Nombre de pixels pendant lesquels la scène reste épinglée, et position à l'écran à ce moment. */
  colle: number;
  epingle: number;
  forme: number;
  coeur: Trio;
  halo: Trio;
}

export function demarrerCiel(canvas: HTMLCanvasElement): void {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return;

  const compiler = (type: number, source: string): WebGLShader | null => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (gl.getShaderParameter(s, gl.COMPILE_STATUS)) return s;
    console.warn('Ciel :', gl.getShaderInfoLog(s));
    return null;
  };
  const vs = compiler(gl.VERTEX_SHADER, VERTEX);
  const fs = compiler(gl.FRAGMENT_SHADER, FRAGMENT);
  if (!vs || !fs) return;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const U = {
    R: u('uR'), T: u('uT'), Bord: u('uBord'), Doux: u('uDoux'), A: u('uA'), B: u('uB'), Ac: u('uAc'),
    Bc: u('uBc'), M: u('uM'), O: u('uO'), K: u('uK'), Oc: u('uOc'), Oh: u('uOh'), Px: u('uPx'),
  };

  const calme = matchMedia('(prefers-reduced-motion: reduce)');
  let zones: Zone[] = [];
  let ancres: Ancre[] = [];
  let echelle = 1;
  let L = 0;
  let H = 0;

  /** Les positions sont lues une fois par mise en page, jamais pendant le défilement. */
  const mesurer = () => {
    L = innerWidth;
    H = innerHeight;
    echelle = Math.min(devicePixelRatio || 1, 1.5) * qualite;
    canvas.width = Math.round(L * echelle);
    canvas.height = Math.round(H * echelle);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const sy = scrollY;
    zones = [...document.querySelectorAll<HTMLElement>('[data-ciel]')].map((el) => {
      const c = JSON.parse(el.dataset.ciel!) as Ciel;
      return {
        haut: el.getBoundingClientRect().top + sy,
        tons: c.tons.flatMap(rvb),
        coupe: (c.coupe ?? [c.tons[1], c.tons[1]]).flatMap(rvb),
        aCoupe: c.coupe ? 1 : 0,
        etoiles: c.etoiles ?? 0,
      };
    });
    ancres = [...document.querySelectorAll<HTMLElement>('[data-astre]')].map((el) => {
      const a = JSON.parse(el.dataset.astre!) as Astre;
      // Dans une scène épinglée (sticky), l'astre reste en place pendant `colle` pixels.
      const scene = el.closest<HTMLElement>('[data-scene]');
      const piste = scene?.parentElement;
      const b = el.getBoundingClientRect();
      let y = b.top + b.height / 2 + sy;
      let colle = 0;
      let epingle = 0;
      if (scene && piste) {
        const hautPiste = piste.getBoundingClientRect().top + sy;
        epingle = b.top - scene.getBoundingClientRect().top + b.height / 2;
        y = hautPiste + epingle;
        colle = Math.max(0, piste.offsetHeight - scene.offsetHeight);
      }
      return {
        x: b.left + b.width / 2,
        y,
        r: Math.min(b.width, b.height) / 2,
        colle,
        epingle,
        forme: FORMES[a.forme],
        coeur: rvb(a.coeur),
        halo: rvb(a.halo),
      };
    });
  };

  let qualite = 1;
  const O = new Float32Array(8);
  const K = new Float32Array(4);
  const Oc = new Float32Array(6);
  const Oh = new Float32Array(6);

  const dessiner = (temps: number) => {
    const sy = scrollY;
    const doux = H * 0.2;
    let i = 0;
    while (i < zones.length - 1 && zones[i + 1]!.haut - sy < H * 0.5) i++;
    let a = zones[i]!;
    let b = zones[i + 1] ?? a;
    let bord = b === a ? H * 4 : b.haut - sy;
    // La limite la plus proche du centre de l'écran peut être celle du dessus.
    if (i > 0 && Math.abs(a.haut - sy - H / 2) < Math.abs(bord - H / 2)) {
      b = a;
      a = zones[i - 1]!;
      bord = b.haut - sy;
    }
    gl.uniform2f(U.R, canvas.width, canvas.height);
    gl.uniform1f(U.Px, echelle);
    gl.uniform1f(U.T, temps);
    gl.uniform1f(U.Bord, bord * echelle);
    gl.uniform1f(U.Doux, doux * echelle);
    gl.uniform3fv(U.A, a.tons);
    gl.uniform3fv(U.B, b.tons);
    gl.uniform3fv(U.Ac, a.coupe);
    gl.uniform3fv(U.Bc, b.coupe);
    gl.uniform4f(U.M, a.aCoupe, b.aCoupe, a.etoiles, b.etoiles);

    O.fill(0);
    let k = 0;
    for (const an of ancres) {
      const brut = an.y - sy;
      const ecran = an.colle ? Math.max(brut, Math.min(an.epingle, brut + an.colle)) : brut;
      if (ecran < -an.r * 4 || ecran > H + an.r * 4 || k > 1) continue;
      const entree = Math.min(1, Math.max(0, (H * 1.05 - ecran) / (H * 0.45)));
      const avance = an.colle ? Math.min(1, Math.max(0, (H - brut) / (H * 0.55 + an.colle))) : entree;
      O.set([an.x * echelle, ecran * echelle, an.r * echelle, entree], k * 4);
      K.set([an.forme, avance], k * 2);
      Oc.set(an.coeur, k * 3);
      Oh.set(an.halo, k * 3);
      k++;
    }
    gl.uniform4fv(U.O, O);
    gl.uniform2fv(U.K, K);
    gl.uniform3fv(U.Oc, Oc);
    gl.uniform3fv(U.Oh, Oh);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  // --- Boucle : 30 images/s au repos, cadence de l'écran pendant le défilement ----------------
  let sale = true;
  let dernier = 0;
  let lent = 0;
  const boucle = (t: number) => {
    requestAnimationFrame(boucle);
    if (document.hidden) return;
    const repos = calme.matches ? Infinity : 33;
    if (!sale && t - dernier < repos) return;
    // Machine à la peine : on baisse la définition une fois ou deux, l'image est douce de toute façon.
    if (dernier && t - dernier > 55 && t - dernier < 400 && qualite > 0.4) {
      if (++lent > 12) {
        qualite *= 0.65;
        lent = 0;
        mesurer();
      }
    }
    dernier = t;
    sale = false;
    dessiner(calme.matches ? 12 : t / 1000);
  };

  mesurer();
  addEventListener('scroll', () => (sale = true), { passive: true });
  new ResizeObserver(() => {
    mesurer();
    sale = true;
  }).observe(document.body);
  addEventListener('resize', () => {
    mesurer();
    sale = true;
  });
  canvas.addEventListener('webglcontextlost', () => document.documentElement.classList.remove('ciel-actif'));
  requestAnimationFrame((t) => {
    boucle(t);
    document.documentElement.classList.add('ciel-actif');
  });
}
