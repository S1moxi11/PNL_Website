export interface Lieu {
  id: string;
  nom: string;
  pays: string;
  /** Latitude, longitude. */
  coord: [number, number];
  /** Vrai quand les sources ne donnent que le pays : le point est posé au centre. */
  approx?: boolean;
}

export interface Clip {
  id: string;
  titre: string;
  /** ISO, avec la précision que donnent les sources : AAAA, AAAA-MM ou AAAA-MM-JJ. */
  date: string;
  lieux: string[];
  minutes?: number;
  note: string;
}

export const lieux: Lieu[] = [
  { id: 'scampia', nom: 'Scampia, Naples', pays: 'Italie', coord: [40.9, 14.24] },
  { id: 'espagne', nom: 'Espagne', pays: 'Espagne', coord: [40.2, -3.7], approx: true },
  { id: 'islande', nom: 'Islande', pays: 'Islande', coord: [64.9, -18.8], approx: true },
  { id: 'namib', nom: 'Désert du Namib', pays: 'Namibie', coord: [-24.0, 15.3] },
  { id: 'tokyo', nom: 'Tokyo', pays: 'Japon', coord: [35.68, 139.69] },
  { id: 'afrique-du-sud', nom: 'Le Cap', pays: 'Afrique du Sud', coord: [-33.92, 18.42] },
  { id: 'tour-eiffel', nom: 'Tour Eiffel, Paris', pays: 'France', coord: [48.858, 2.294] },
  { id: 'tarterets', nom: 'Les Tarterêts et Ivry', pays: 'France', coord: [48.606, 2.47] },
  { id: 'jamaique', nom: 'Jamaïque', pays: 'Jamaïque', coord: [18.1, -77.3], approx: true },
];

export const clips: Clip[] = [
  {
    id: 'le-monde-ou-rien',
    titre: 'Le monde ou rien',
    date: '2015-06-12',
    lieux: ['scampia'],
    note: "Quelques amis, un avion pour Naples, et les barres de Scampia, le décor de la série Gomorra. C'est le clip qui change tout.",
  },
  {
    id: 'jsuis-pnl',
    titre: "J'suis PNL",
    date: '2015-07-31',
    lieux: ['espagne'],
    note: "Sept semaines après Naples, l'Espagne en plein été.",
  },
  {
    id: 'oh-lala',
    titre: 'Oh Lala',
    date: '2015',
    lieux: ['islande'],
    note: "Du rap de cité dans un paysage où il n'y a personne. L'idée deviendra une signature.",
  },
  {
    id: 'la-vie-est-belle',
    titre: 'La vie est belle',
    date: '2016-03',
    lieux: ['namib'],
    note: 'Le désert du Namib, réalisé par Mess. Premier extrait de Dans la légende.',
  },
  {
    id: 'tchiki-tchiki',
    titre: 'Tchiki Tchiki',
    date: '2016',
    lieux: ['tokyo'],
    note: "Le fantôme de la vidéographie : tourné à Tokyo, puis retiré d'internet pour une question de droits. Le morceau n'est pas sur l'album.",
  },
  {
    id: 'a-l-ammoniaque',
    titre: "À l'ammoniaque",
    date: '2018-06-22',
    lieux: ['afrique-du-sud'],
    note: "Kamerameha, Mess et Kim Chapiron à la réalisation. Un mois à chercher l'idée, trois mois de travail.",
  },
  {
    id: 'au-dd',
    titre: 'Au DD',
    date: '2019-03-22',
    lieux: ['tour-eiffel'],
    note: "Un direct mystérieux démarre à minuit. À 20 h, le clip tombe : ils sont au sommet de la tour Eiffel, privatisée pour l'occasion.",
  },
  {
    id: 'deux-freres',
    titre: 'Deux frères',
    date: '2019-05-03',
    lieux: ['tarterets'],
    note: "Retour en bas. La cité Gagarine d'Ivry-sur-Seine en avril, puis les Tarterêts, pour rejouer l'enfance.",
  },
  {
    id: 'blanka',
    titre: 'Blanka',
    date: '2019-08-02',
    lieux: ['jamaique'],
    note: "L'été de Deux frères se termine en Jamaïque.",
  },
];

/** La série de quatre clips scénarisés tirée de Dans la légende. */
export const saga: { titre: string; date: string; minutes: number }[] = [
  { titre: 'Naha', date: '2016-09-15', minutes: 8 },
  { titre: 'Onizuka', date: '2016-11-04', minutes: 13 },
  { titre: 'Bené', date: '2017-02-10', minutes: 16 },
  { titre: "Jusqu'au dernier gramme", date: '2017-07-07', minutes: 29 },
];
