/** Architecture générée au build : fenêtres dans les lettres et ligne de tours. */
import type { Font } from 'fontkit';

/** Aléa déterministe : la même ville à chaque build. */
export function alea(graine: number): () => number {
  let a = graine >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Point = [number, number];
type Chemin = ReturnType<Font['layout']>['glyphs'][number]['path'];

/** Contours d'un tracé, courbes aplaties. */
export function contours(path: Chemin): Point[][] {
  const out: Point[][] = [];
  let c: Point[] = [];
  let [px, py] = [0, 0];
  for (const { command, args } of path.commands) {
    const a = args as number[];
    if (command === 'moveTo') {
      if (c.length) out.push(c);
      c = [[a[0]!, a[1]!]];
    } else if (command === 'lineTo') c.push([a[0]!, a[1]!]);
    else if (command === 'quadraticCurveTo') {
      for (let i = 1; i <= 8; i++) {
        const t = i / 8, u = 1 - t;
        c.push([u * u * px + 2 * u * t * a[0]! + t * t * a[2]!, u * u * py + 2 * u * t * a[1]! + t * t * a[3]!]);
      }
    } else if (command === 'bezierCurveTo') {
      for (let i = 1; i <= 10; i++) {
        const t = i / 10, u = 1 - t;
        c.push([
          u ** 3 * px + 3 * u * u * t * a[0]! + 3 * u * t * t * a[2]! + t ** 3 * a[4]!,
          u ** 3 * py + 3 * u * u * t * a[1]! + 3 * u * t * t * a[3]! + t ** 3 * a[5]!,
        ]);
      }
    }
    if (a.length) [px, py] = [a[a.length - 2]!, a[a.length - 1]!];
  }
  if (c.length) out.push(c);
  return out;
}

/** Règle non nulle. */
export function dedans(polys: Point[][], x: number, y: number): boolean {
  let w = 0;
  for (const p of polys)
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [xi, yi] = p[i]!, [xj, yj] = p[j]!;
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) w += yi > yj ? 1 : -1;
    }
  return w !== 0;
}

export interface Grille {
  pasX: number;
  pasY: number;
  l: number;
  h: number;
}

/** Fenêtres entièrement contenues dans la forme. Renvoie le tracé de toutes, et celui des allumées. */
export function fenetres(polys: Point[][], L: number, H: number, g: Grille, part: number, rnd: () => number) {
  let toutes = '';
  let allumees = '';
  const marge = 5;
  for (let y = g.pasY * 0.5; y + g.h < H; y += g.pasY)
    for (let x = g.pasX * 0.4; x + g.l < L; x += g.pasX) {
      const coins = [
        [x - marge, y - marge],
        [x + g.l + marge, y - marge],
        [x - marge, y + g.h + marge],
        [x + g.l + marge, y + g.h + marge],
      ] as Point[];
      if (!coins.every(([cx, cy]) => dedans(polys, cx, cy))) continue;
      const d = `M${x.toFixed(0)} ${y.toFixed(0)}h${g.l}v${g.h}h-${g.l}z`;
      toutes += d;
      if (rnd() < part) allumees += d;
    }
  return { toutes, allumees };
}

export function rectangle(x: number, y: number, l: number, h: number): Point[] {
  return [[x, y], [x + l, y], [x + l, y + h], [x, y + h]];
}
