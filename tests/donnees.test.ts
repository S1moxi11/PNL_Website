import assert from 'node:assert/strict';
import { test } from 'node:test';
import { clips, lieux, saga } from '../src/data/clips.ts';
import { disques, dureeTotale } from '../src/data/disques.ts';
import { etages, ouverture } from '../src/data/etages.ts';
import { quartiers } from '../src/data/tours.ts';
import { mmss, normaliser } from '../src/lib/texte.ts';

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const contraste = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x! + 0.05) / (y! + 0.05);
};

test("l'encre de chaque étage est lisible sur chaque ton de son ciel (WCAG AA)", () => {
  for (const e of etages) {
    const fonds = [...(e.ere.ciel.coupe ?? e.ere.ciel.tons)];
    for (const f of fonds) assert.ok(contraste(e.ere.encre, f) >= 4.5, `${e.id} : ${e.ere.encre} sur ${f} = ${contraste(e.ere.encre, f).toFixed(2)}`);
  }
});

test("le texte de l'ouverture est lisible sur la moitié haute du ciel", () => {
  for (const f of ouverture.ciel.tons.slice(0, 2)) assert.ok(contraste(ouverture.encre, f) >= 4.5, `${f} = ${contraste(ouverture.encre, f).toFixed(2)}`);
});

test('les durées additionnées retombent sur la durée publiée de chaque disque', () => {
  // Durées publiées, à quelques secondes d'arrondi près selon la plateforme.
  const publiees: Record<string, string> = { 'que-la-famille': '51:12', 'le-monde-chico': '70:13', 'dans-la-legende': '66:30', 'deux-freres': '73:14' };
  for (const d of disques) {
    const [m, s] = publiees[d.slug]!.split(':').map(Number);
    const ecart = Math.abs(dureeTotale(d) - (m! * 60 + s!));
    assert.ok(ecart <= 10, `${d.titre} : ${mmss(dureeTotale(d))} au lieu de ${publiees[d.slug]}`);
  }
});

test('les pistes sont numérotées sans trou et les disques sont dans l’ordre', () => {
  for (const d of disques) d.morceaux.forEach((m, i) => assert.equal(m.n, i + 1, `${d.titre}, ${m.titre}`));
  const dates = disques.map((d) => d.sortie);
  assert.deepEqual(dates, [...dates].sort());
});

test('tous les renvois entre morceaux, clips et lieux existent', () => {
  for (const d of disques)
    for (const m of d.morceaux) {
      if (m.clip) assert.ok(clips.some((c) => c.id === m.clip), `clip ${m.clip}`);
      if (m.saga) assert.ok(saga.some((s) => s.titre === m.saga), `saga ${m.saga}`);
    }
  for (const c of clips) for (const l of c.lieux) assert.ok(lieux.some((x) => x.id === l), `lieu ${l}`);
  for (const l of lieux) assert.ok(clips.some((c) => c.lieux.includes(l.id)), `aucun clip à ${l.nom}`);
});

test('la recherche ignore accents, ligatures et casse', () => {
  const index = quartiers.flatMap((q) => q.tours);
  const chercher = (q: string) => index.filter((t) => normaliser(q).split(' ').every((m) => t.index.includes(m))).map((t) => t.titre);
  assert.deepEqual(chercher('BENE'), ['Bené']);
  assert.deepEqual(chercher('coeurs'), ['Cœurs']);
  assert.deepEqual(chercher('islande'), ['Oh Lala']);
  assert.ok(chercher('rkm').includes('Athéna'));
});
