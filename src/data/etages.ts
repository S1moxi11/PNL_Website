import type { Ere } from './types.ts';

export interface Etage {
  id: string;
  /** Ce qui est gravé sur le bouton de l'ascenseur. */
  bouton: string;
  nom: string;
  periode: string;
  /** Lignes du titre sur mobile ; mises bout à bout sur grand écran. */
  titre: string[];
  /**
   * Largeur des lettres (axe wdth d'Anybody, 50 → 150).
   * En bas de la tour elles sont serrées ; elles s'ouvrent à mesure qu'on monte.
   */
  wdth: number;
  ere: Ere;
}

export const ouverture: Ere = {
  ciel: { tons: ['#1b2a63', '#7d5a94', '#ff9d5c'] },
  encre: '#fff4e2',
  accent: '#ffc46b',
  astre: { forme: 'soleil', coeur: '#ffe9b0', halo: '#ff7a3d' },
};

export const etages: Etage[] = [
  {
    id: 'tarterets',
    bouton: 'RDC',
    nom: 'Les Tarterêts',
    periode: '1986 – 2007',
    titre: ['Les', 'Tarterêts'],
    wdth: 50,
    ere: {
      ciel: { tons: ['#141a3f', '#0f3b4c', '#0c4f55'] },
      encre: '#f6ecd6',
      accent: '#ffb648',
      astre: { forme: 'lampadaire', coeur: '#ffd58a', halo: '#ff9a2e' },
    },
  },
  {
    id: 'halls',
    bouton: '1',
    nom: 'Les halls',
    periode: '2008 – 2014',
    titre: ['Les', 'halls'],
    wdth: 54,
    ere: {
      ciel: { tons: ['#b6cf9c', '#c9d9a8', '#a9c79a'] },
      encre: '#10261d',
      accent: '#1c5a45',
      astre: { forme: 'neon', coeur: '#fbffe9', halo: '#eaffc4' },
    },
  },
  {
    id: 'que-la-famille',
    bouton: '2',
    nom: 'Que la famille',
    periode: '2 mars 2015',
    titre: ['Que la', 'famille'],
    wdth: 66,
    ere: {
      ciel: { tons: ['#f7eef0', '#f5dbe1', '#edbcc8'] },
      encre: '#3d0a1a',
      accent: '#b3163f',
      astre: { forme: 'piece', coeur: '#e2879c', halo: '#d8456a' },
    },
  },
  {
    id: 'le-monde-chico',
    bouton: '3',
    nom: 'Le Monde Chico',
    periode: '30 octobre 2015',
    titre: ['Le Monde', 'Chico'],
    wdth: 80,
    ere: {
      ciel: { tons: ['#a80f66', '#a80f66', '#a80f66'], coupe: ['#a80f66', '#cf0a36'] },
      encre: '#ffffff',
      accent: '#ffe600',
      astre: { forme: 'lunettes', coeur: '#f4f1f4', halo: '#ffe600' },
    },
  },
  {
    id: 'dans-la-legende',
    bouton: '4',
    nom: 'Dans la légende',
    periode: '16 septembre 2016',
    titre: ['Dans la', 'légende'],
    wdth: 96,
    ere: {
      ciel: { tons: ['#ffb31f', '#ff8a45', '#f4719a'] },
      encre: '#2b0a47',
      accent: '#5a1487',
      astre: { forme: 'planete', coeur: '#3c1166', halo: '#ffe1a8' },
    },
  },
  {
    id: 'silence',
    bouton: '5',
    nom: 'Le silence',
    periode: '2016 – 2018',
    titre: ['Le silence'],
    wdth: 110,
    ere: {
      ciel: { tons: ['#2a1259', '#2b2474', '#2a4690'] },
      encre: '#ece8ff',
      accent: '#a9b8ff',
      astre: { forme: 'point', coeur: '#ffffff', halo: '#a9b8ff' },
    },
  },
  {
    id: 'deux-freres',
    bouton: '6',
    nom: 'Deux frères',
    periode: '5 avril 2019',
    titre: ['Deux', 'frères'],
    wdth: 124,
    ere: {
      ciel: { tons: ['#d2c8d8', '#aed3e0', '#e3c3cf'] },
      encre: '#0f1d42',
      accent: '#274bb8',
      astre: { forme: 'anneau', coeur: '#ffffff', halo: '#ffffff' },
    },
  },
  {
    id: 'un-jour-de-paix',
    bouton: '7',
    nom: 'Un jour de paix',
    periode: 'décembre 2023',
    titre: ['Un jour', 'de paix'],
    wdth: 138,
    ere: {
      ciel: { tons: ['#cbb48a', '#dccaa3', '#cfb093'] },
      encre: '#2d2010',
      accent: '#5c4420',
      astre: { forme: 'brume', coeur: '#fffbea', halo: '#fff3cf' },
    },
  },
  {
    id: 'toit',
    bouton: 'Toit',
    nom: "Aujourd'hui",
    periode: 'décembre 2026',
    titre: ['Le toit'],
    wdth: 150,
    ere: {
      ciel: { tons: ['#0b1547', '#23307f', '#5b3b93'], etoiles: 1 },
      encre: '#f7f0ff',
      accent: '#ffb48c',
      astre: { forme: 'jumeaux', coeur: '#fff6e4', halo: '#ffb48c' },
    },
  },
];

export function etage(id: string): Etage {
  const e = etages.find((x) => x.id === id);
  if (!e) throw new Error(`Étage inconnu : ${id}`);
  return e;
}
