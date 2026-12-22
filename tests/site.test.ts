/** À lancer après `npm run build` : vérifie le site tel qu'il sera publié. */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const dist = new URL('../dist/', import.meta.url).pathname;
const base = (process.env.BASE ?? '/PNL_Website').replace(/\/$/, '');
const pages = existsSync(dist)
  ? (readdirSync(dist, { recursive: true }) as string[]).filter((f) => f.endsWith('.html') && !f.startsWith('PAGES'))
  : [];
const lire = (f: string) => readFileSync(join(dist, f), 'utf8');

test('le site est construit', () => assert.ok(pages.length >= 8, 'Lancez npm run build avant les tests.'));

test('chaque lien interne mène à une page et à une ancre qui existent', () => {
  for (const f of pages) {
    for (const [, href] of lire(f).matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
      if (/^(https?:|mailto:)/.test(href!)) continue;
      const [chemin, ancre] = href!.split('#') as [string, string?];
      const cible = chemin ? chemin.split('?')[0]!.slice(base.length).replace(/^\//, '') + 'index.html' : f;
      assert.ok(existsSync(join(dist, cible)), `${f} → ${href}`);
      if (ancre) assert.match(lire(cible), new RegExp(`\\sid="${ancre}"`), `${f} → ${href}`);
    }
  }
});

test('un seul h1, une langue, une description et un texte alternatif partout', () => {
  for (const f of pages) {
    const html = lire(f);
    assert.equal(html.match(/<h1\b/g)?.length, 1, `h1 dans ${f}`);
    assert.match(html, /<html lang="fr"/);
    assert.match(html, /<meta name="description" content="[^"]{10,}"/);
    for (const [img] of html.matchAll(/<img\b[^>]*>/g)) assert.match(img, /\salt(=|\s|>)/, `${f} : ${img.slice(0, 90)}`);
  }
});

test('les anciennes adresses redirigent encore', () => {
  for (const n of ['success', 'aboutme', 'contact']) assert.match(lire(`PAGES/${n}.html`), /http-equiv="refresh"/);
});
