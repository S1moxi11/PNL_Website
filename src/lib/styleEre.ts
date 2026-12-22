import type { Astre, Ere } from '../data/types.ts';

/** Variables CSS et attribut data-ciel d'une zone. */
export function zone(ere: Ere, extra = '') {
  const { tons, coupe } = ere.ciel;
  const v = [
    `--encre:${ere.encre}`,
    `--accent:${ere.accent}`,
    `--fond-bouton:${tons[1]}`,
    `--c1:${tons[0]}`,
    `--c2:${tons[1]}`,
    `--c3:${tons[2]}`,
    ...(coupe ? [`--g:${coupe[0]}`, `--d:${coupe[1]}`] : []),
    extra,
  ];
  return { style: v.filter(Boolean).join(';'), 'data-ciel': JSON.stringify(ere.ciel) };
}

/** Emplacement d'un astre : peint par la voûte WebGL, ou en CSS si elle est absente (global.css). */
export function astre(a: Astre, position = '') {
  return {
    'data-astre': JSON.stringify(a),
    'data-forme': a.forme,
    style: [`--coeur:${a.coeur}`, `--halo:${a.halo}`, position].filter(Boolean).join(';'),
  };
}
