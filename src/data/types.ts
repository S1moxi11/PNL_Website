export type Hex = `#${string}`;

/** Ce que la voûte (canvas WebGL) dessine derrière un étage. */
export interface Ciel {
  /** Haut, milieu, bas de l'écran. */
  tons: [Hex, Hex, Hex];
  /** Coupe verticale gauche / droite, comme le visage du Monde Chico. */
  coupe?: [Hex, Hex];
  /** 0 → 1 */
  etoiles?: number;
}

export type FormeAstre =
  | 'soleil'
  | 'lampadaire'
  | 'neon'
  | 'piece'
  | 'lunettes'
  | 'planete'
  | 'point'
  | 'anneau'
  | 'brume'
  | 'jumeaux';

export interface Astre {
  forme: FormeAstre;
  coeur: Hex;
  halo: Hex;
}

export interface Ere {
  ciel: Ciel;
  /** Couleur de texte, lisible (≥ 4,5:1) sur chaque ton du ciel. Voir tests/donnees.test.ts */
  encre: Hex;
  /** Couleur de signal : éléments larges et graphiques. */
  accent: Hex;
  astre: Astre;
}
