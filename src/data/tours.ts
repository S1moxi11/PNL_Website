/** La cité : tous les morceaux, avec ce que la recherche et les filtres doivent savoir. */
import { clips, lieux, saga } from './clips.ts';
import { disques, type Disque, type Morceau } from './disques.ts';
import { mmss, normaliser } from '../lib/texte.ts';

export interface Tour {
  id: string;
  titre: string;
  disque: string;
  slug: string;
  n: number;
  s: number;
  duree: string;
  feat?: string;
  clip?: { quand: string; ou?: string; note?: string };
  /** Texte normalisé dans lequel on cherche. */
  index: string;
}

const formats = {
  4: (d: string) => d,
  7: (d: string) => new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d)),
  10: (d: string) =>
    new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d)),
} as const;
export const dateTexte = (iso: string): string => formats[iso.length as 4 | 7 | 10](iso);

export const nomLieu = (id: string): string => {
  const l = lieux.find((x) => x.id === id);
  if (!l) throw new Error(`Lieu inconnu : ${id}`);
  return l.nom === l.pays || l.nom.includes(l.pays) ? l.nom : `${l.nom} (${l.pays})`;
};

export function tour(d: Disque, m: Morceau): Tour {
  const c = clips.find((x) => x.id === m.clip);
  const e = saga.find((x) => x.titre === m.saga);
  const clip = c
    ? { quand: dateTexte(c.date), ou: c.lieux.map(nomLieu).join(', '), note: c.note }
    : e
      ? { quand: dateTexte(e.date), note: `Épisode ${saga.indexOf(e) + 1} sur ${saga.length} de la saga Dans la légende, ${e.minutes} minutes.` }
      : undefined;
  return {
    id: `${d.slug}-${m.n}`,
    titre: m.titre,
    disque: d.titre,
    slug: d.slug,
    n: m.n,
    s: m.s,
    duree: mmss(m.s),
    feat: m.feat,
    clip,
    index: normaliser([m.titre, m.feat, d.titre, d.sortie.slice(0, 4), clip?.ou].filter(Boolean).join(' ')),
  };
}

export const quartiers = disques.map((d) => ({ disque: d, tours: d.morceaux.map((m) => tour(d, m)) }));
