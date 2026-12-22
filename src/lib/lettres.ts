import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import * as fontkit from 'fontkit';
import { contours, fenetres, type Grille } from './ville.ts';

/**
 * Mesure et extraction de glyphes au moment du build.
 *
 * Les titres du site remplissent exactement la largeur disponible, quelle que soit la
 * largeur de lettre (axe wdth) de l'étage. Plutôt que de mesurer dans le navigateur
 * (décalage de mise en page, JavaScript), on lit la police ici et on écrit un simple
 * facteur dans le CSS : taille = 100cqi × facteur.
 */
const police = fontkit.create(
  readFileSync(resolve(process.cwd(), 'node_modules/@fontsource-variable/anybody/files/anybody-latin-wdth-normal.woff2')),
) as fontkit.Font;
const instances = new Map<string, fontkit.Font>();

function instance(wdth: number, wght: number): fontkit.Font {
  const cle = `${wdth}/${wght}`;
  let f = instances.get(cle);
  if (!f) {
    f = police.getVariation({ wdth, wght });
    instances.set(cle, f);
  }
  return f;
}

/**
 * L'espace d'Anybody passe de presque rien (wdth 50) à démesuré (wdth 150).
 * On vise un blanc régulier et on écrit la différence dans word-spacing.
 */
export const espaceMot = (wdth: number, wght = 900): number =>
  0.2 + (wdth - 50) * 0.0016 - instance(wdth, wght).layout(' ').advanceWidth / police.unitsPerEm;

/** Largeur d'un texte, en em. */
export function largeur(texte: string, wdth: number, wght = 900): number {
  const espaces = texte.split(' ').length - 1;
  return instance(wdth, wght).layout(texte).advanceWidth / police.unitsPerEm + espaces * espaceMot(wdth);
}

/** Facteur à multiplier par la largeur du conteneur pour que le texte la remplisse. */
export function calage(texte: string, wdth: number, wght = 900): number {
  return 0.985 / largeur(texte, wdth, wght);
}

/** Un mot bâti en dur : tracé des lettres, fenêtres, dimensions. */
export function batir(mot: string, wdth: number, hauteur: number, g: Grille, part: number, rnd: () => number, chasse = 0) {
  const run = instance(wdth, 900).layout(mot);
  const k = hauteur / police.capHeight;
  let x = 0;
  let d = '';
  let toutes = '';
  let allumees = '';
  const n = run.glyphs.length;
  run.glyphs.forEach((glyphe, i) => {
    const p = glyphe.path.scale(k, -k).translate(x, hauteur);
    d += p.toSVG();
    const boite = contours(p);
    const f = fenetres(boite, x + run.positions[i]!.xAdvance * k, hauteur, g, part, rnd);
    toutes += f.toutes;
    allumees += f.allumees;
    x += run.positions[i]!.xAdvance * k + (i < n - 1 ? chasse : 0);
  });
  return { d, toutes, allumees, largeur: Math.round(x), hauteur };
}
