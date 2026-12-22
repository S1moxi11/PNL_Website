import type { Ere } from './types.ts';
import { etage } from './etages.ts';

export interface Morceau {
  n: number;
  titre: string;
  /** Durée en secondes. */
  s: number;
  feat?: string;
  /** Identifiant dans clips.ts, ou épisode de la saga. */
  clip?: string;
  saga?: string;
  bonus?: boolean;
}

export interface Disque {
  slug: string;
  titre: string;
  genre: 'EP' | 'Album' | 'Single';
  sortie: string;
  sortieTexte: string;
  pochette: 'que-la-famille' | 'le-monde-chico' | 'dans-la-legende' | 'deux-freres' | 'gaza';
  altPochette: string;
  certification?: { niveau: string; quand: string };
  ere: Ere;
  wdth: number;
  lignes: string[];
  accroche: string;
  regard: string[];
  reperes: { cle: string; valeur: string }[];
  morceaux: Morceau[];
}

/** « 3:46 » → 226 */
const t = (mmss: string): number => {
  const [m, s] = mmss.split(':').map(Number);
  return m! * 60 + s!;
};

export const disques: Disque[] = [
  {
    slug: 'que-la-famille',
    titre: 'Que la famille',
    genre: 'EP',
    sortie: '2015-03-02',
    sortieTexte: '2 mars 2015',
    pochette: 'que-la-famille',
    altPochette:
      'Un cœur anatomique rouge dont la moitié basse est emballée de billets de 500 euros, avec un médaillon gravé QLF.',
    certification: { niveau: 'Double platine', quand: '28 février 2025' },
    ere: etage('que-la-famille').ere,
    wdth: etage('que-la-famille').wdth,
    lignes: ['Que la', 'famille'],
    accroche: 'Un cœur emballé dans des billets de 500. Tout le programme tient sur la pochette.',
    regard: [
      "Douze titres, cinquante et une minutes, et déjà la formule entière : des nappes qui flottent, des voix passées dans l'Auto-Tune jusqu'à devenir un instrument, et des mots de tous les jours posés dessus sans décoration.",
      "Les invités s'appellent Bizon, Ilinas, S-Pion, RKM, N'Dirty Deh. Aucune tête d'affiche, l'entourage d'abord. Le titre n'est pas une image.",
      "La certification double platine arrive le 28 février 2025, à deux jours des dix ans du disque.",
    ],
    reperes: [
      { cle: 'Label', valeur: 'QLF, le leur' },
      { cle: 'Mix', valeur: 'Nk.F' },
    ],
    morceaux: [
      { n: 1, titre: 'Je vis, je visser', s: t('3:46') },
      { n: 2, titre: 'Lala', s: t('4:18') },
      { n: 3, titre: 'Différents', s: t('6:11') },
      { n: 4, titre: 'Obligés de prendre', s: t('3:22') },
      { n: 5, titre: 'De la fenêtre au ter-ter', s: t('4:29'), feat: 'Bizon, Ilinas, S-Pion' },
      { n: 6, titre: 'PNL', s: t('3:42') },
      { n: 7, titre: "J'comprends pas", s: t('4:43') },
      { n: 8, titre: 'Gala gala', s: t('3:44') },
      { n: 9, titre: 'La petite voix', s: t('4:20') },
      { n: 10, titre: 'Athéna', s: t('4:53'), feat: "RKM, N'Dirty Deh" },
      { n: 11, titre: 'Recherche du bonheur', s: t('3:42') },
      { n: 12, titre: 'Simba', s: t('4:02') },
    ],
  },
  {
    slug: 'le-monde-chico',
    titre: 'Le Monde Chico',
    genre: 'Album',
    sortie: '2015-10-30',
    sortieTexte: '30 octobre 2015',
    pochette: 'le-monde-chico',
    altPochette:
      'Un visage dessiné au trait, coupé en deux dans le sens de la hauteur : une moitié magenta, une moitié rouge, réunies par une paire de lunettes jaunes.',
    certification: { niveau: 'Triple platine', quand: '17 septembre 2019' },
    ere: etage('le-monde-chico').ere,
    wdth: etage('le-monde-chico').wdth,
    lignes: ['Le Monde', 'Chico'],
    accroche: 'Deux moitiés de visage, une seule paire de lunettes.',
    regard: [
      "Huit mois après l'EP, le premier album. La pochette règle la question de savoir qui est qui : Ademo d'un côté, N.O.S de l'autre, un seul visage.",
      "Le disque sort après un été où chaque clip a élargi la carte : Naples en juin, l'Espagne en juillet, puis l'Islande.",
      "Que la mif réunit la bande au complet : S-Pion, Pti Moha, F430, Ilinas.",
    ],
    reperes: [
      { cle: 'Label', valeur: 'QLF' },
      { cle: 'Mix', valeur: 'Nk.F' },
      { cle: 'Extrait clé', valeur: 'Le monde ou rien, 12 juin 2015' },
    ],
    morceaux: [
      { n: 1, titre: 'Le monde ou rien', s: t('4:16'), clip: 'le-monde-ou-rien' },
      { n: 2, titre: 'Sur Paname', s: t('4:07') },
      { n: 3, titre: 'Oh Lala', s: t('4:07'), clip: 'oh-lala' },
      { n: 4, titre: "J'vends", s: t('3:50') },
      { n: 5, titre: 'Abonné', s: t('3:37') },
      { n: 6, titre: "J'suis PNL", s: t('4:31'), clip: 'jsuis-pnl' },
      { n: 7, titre: 'Mexico', s: t('4:05') },
      { n: 8, titre: 'Porte de Mesrine', s: t('4:51') },
      { n: 9, titre: 'Dans ta rue', s: t('5:29') },
      { n: 10, titre: 'Laisse', s: t('3:43') },
      { n: 11, titre: 'Loin des hommes', s: t('2:48') },
      { n: 12, titre: 'Le M', s: t('4:09') },
      { n: 13, titre: 'Rebenga', s: t('4:20'), feat: 'RKM' },
      { n: 14, titre: 'Plus Tony que Sosa', s: t('4:18') },
      { n: 15, titre: 'Que la mif', s: t('4:23'), feat: 'S-Pion, Pti Moha, F430, Ilinas' },
      { n: 16, titre: 'Tempête', s: t('3:59') },
      { n: 17, titre: 'Dans la soucoupe', s: t('3:46') },
    ],
  },
  {
    slug: 'dans-la-legende',
    titre: 'Dans la légende',
    genre: 'Album',
    sortie: '2016-09-16',
    sortieTexte: '16 septembre 2016',
    pochette: 'dans-la-legende',
    altPochette:
      'Deux visages en gros plan, orange et violets, dont les lunettes de soleil reflètent la Terre vue depuis l’espace.',
    certification: { niveau: 'Diamant', quand: 'mai 2017' },
    ere: etage('dans-la-legende').ere,
    wdth: etage('dans-la-legende').wdth,
    lignes: ['Dans la', 'légende'],
    accroche: 'Ils regardent la Terre, et elle tient dans leurs lunettes.',
    regard: [
      "Seize titres, une heure six. Le tempo ralentit encore, les guitares s'installent à côté des synthés, et la France découvre qu'elle a envie de cloud rap.",
      "Autour du disque, une série de quatre clips scénarisés suit la même histoire. Le premier épisode dure huit minutes, le dernier presque une demi-heure.",
      "Disque de diamant en mai 2017, huit mois après la sortie, et toujours en indépendant.",
    ],
    reperes: [
      { cle: 'Label', valeur: 'QLF' },
      { cle: 'Mix', valeur: 'Nk.F' },
      { cle: 'La saga', valeur: 'Naha, Onizuka, Bené, Jusqu’au dernier gramme' },
    ],
    morceaux: [
      { n: 1, titre: 'DA', s: t('3:50') },
      { n: 2, titre: 'Naha', s: t('4:45'), saga: 'Naha' },
      { n: 3, titre: 'Dans la légende', s: t('3:54') },
      { n: 4, titre: 'Mira', s: t('3:35') },
      { n: 5, titre: "J'suis QLF", s: t('4:28') },
      { n: 6, titre: 'La vie est belle', s: t('3:53'), clip: 'la-vie-est-belle' },
      { n: 7, titre: 'Kratos', s: t('3:36') },
      { n: 8, titre: 'Luz de Luna', s: t('4:04') },
      { n: 9, titre: 'Tu sais pas', s: t('3:31') },
      { n: 10, titre: 'Sheita', s: t('4:16') },
      { n: 11, titre: 'Humain', s: t('4:38') },
      { n: 12, titre: 'Bambina', s: t('4:46') },
      { n: 13, titre: 'Bené', s: t('3:10'), saga: 'Bené' },
      { n: 14, titre: 'Uranus', s: t('4:00') },
      { n: 15, titre: 'Onizuka', s: t('4:12'), saga: 'Onizuka' },
      { n: 16, titre: "Jusqu'au dernier gramme", s: t('5:52'), saga: "Jusqu'au dernier gramme" },
    ],
  },
  {
    slug: 'deux-freres',
    titre: 'Deux frères',
    genre: 'Album',
    sortie: '2019-04-05',
    sortieTexte: '5 avril 2019',
    pochette: 'deux-freres',
    altPochette:
      'Ademo et N.O.S côte à côte, baignés de lumière bleue et cuivrée, entourés par un grand anneau de néon blanc.',
    certification: { niveau: 'Double diamant', quand: 'certifié SNEP' },
    ere: etage('deux-freres').ere,
    wdth: etage('deux-freres').wdth,
    lignes: ['Deux', 'frères'],
    accroche: 'Un anneau de lumière, deux profils tournés vers le haut.',
    regard: [
      "Seize titres à la sortie, puis six de plus dans l'édition augmentée. 113 214 ventes la première semaine, platine en cinq jours.",
      "L'anneau de la pochette les enferme et les couronne en même temps. Le titre, lui, est le plus simple de leur discographie.",
      "Depuis, tous les morceaux de l'album ont été certifiés single de diamant. Tous.",
    ],
    reperes: [
      { cle: 'Label', valeur: 'QLF' },
      { cle: 'Mix', valeur: 'Nk.F' },
      { cle: 'Première semaine', valeur: '113 214 ventes' },
    ],
    morceaux: [
      { n: 1, titre: 'Au DD', s: t('4:07'), clip: 'au-dd' },
      { n: 2, titre: 'Autre monde', s: t('4:41') },
      { n: 3, titre: 'Chang', s: t('5:14') },
      { n: 4, titre: 'Blanka', s: t('4:14'), clip: 'blanka' },
      { n: 5, titre: "91's", s: t('3:53') },
      { n: 6, titre: "À l'ammoniaque", s: t('5:16'), clip: 'a-l-ammoniaque' },
      { n: 7, titre: 'Celsius', s: t('4:02') },
      { n: 8, titre: 'Deux frères', s: t('4:07'), clip: 'deux-freres' },
      { n: 9, titre: 'Hasta la vista', s: t('3:36') },
      { n: 10, titre: 'Cœurs', s: t('5:57') },
      { n: 11, titre: 'Shenmue', s: t('4:09') },
      { n: 12, titre: 'Kuta Ubud', s: t('5:04') },
      { n: 13, titre: 'Menace', s: t('3:08') },
      { n: 14, titre: 'Zoulou Tchaing', s: t('5:25') },
      { n: 15, titre: 'Déconnecté', s: t('5:16') },
      { n: 16, titre: 'La misère est si belle', s: t('5:04') },
    ],
  },
];

/** Titres ajoutés à l'édition augmentée ; seule la durée de Capuche est documentée dans mes sources. */
export const bonusDeuxFreres = ['Ryuk', 'Comme pas deux', 'Sibérie', 'Bang', 'Capuche', 'Frontières'];

export const dureeTotale = (d: Disque): number => d.morceaux.reduce((a, m) => a + m.s, 0);

export const nombreDeMorceaux = disques.reduce((a, d) => a + d.morceaux.length, 0);
