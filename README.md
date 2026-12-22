# PNL, neuf étages

L'histoire de Tarik (Ademo) et Nabil (N.O.S), des Tarterêts au sommet de la tour Eiffel, racontée comme on monte un immeuble. Site de fan, sans lien avec PNL ni QLF.

![Les lettres P, N et L en tours d'immeuble devant un soleil couchant](public/partage.jpg)

## Lancer le site

Il faut Node 22.23.4 ou plus récent.

```bash
npm install
npm run dev
```

Le site est sur <http://localhost:4321/PNL_Website/>.

| Commande | Effet |
| --- | --- |
| `npm run dev` | serveur de développement |
| `npm run build` | vérifie les types, puis construit le site dans `dist/` |
| `npm test` | teste les données et le site construit (lancer `build` avant) |
| `npm run preview` | sert `dist/` tel qu'il sera publié |

## Publier

Le site a maintenant une étape de build : GitHub Pages ne peut plus servir la racine du dépôt.

1. Dans **Settings → Pages → Source**, choisir **GitHub Actions**.
2. Fusionner sur `main`. Le workflow `.github/workflows/deploy.yml` construit, teste et publie.

Pour un autre hébergement ou un domaine à la racine :

```bash
SITE=https://exemple.fr BASE=/ npm run build
```

## L'idée

- **Neuf étages.** Le récit va du rez-de-chaussée (1986) au toit (aujourd'hui). La navigation est un panneau d'ascenseur.
- **Les lettres s'élargissent avec l'altitude.** La police Anybody a un axe de largeur de 50 à 150 : serrée comme une barre aux Tarterêts, grande ouverte sur le toit.
- **Le ciel vient des pochettes.** Chaque étage prend ses couleurs au disque dont il parle, avec son astre : lampadaire, néon, cœur, lunettes, planète, anneau.
- **Tout se visite.** La cité aligne les 61 morceaux, une tour chacun, dont la hauteur est la durée. Le monde place les clips sur un globe.

## Où trouver quoi

```
src/
  data/         le contenu : étages, disques et morceaux, clips et lieux, sources
  components/   la mise en scène ; un fichier par étage dans etages/
  pages/        accueil, cite, monde, disques/[slug], a-propos, 404
  lib/          calculs faits au build : calage des titres, fenêtres, points du globe
  scripts/      ciel.ts, le ciel en WebGL
  styles/       global.css
tests/          contraste, durées, liens, accessibilité de base
```

- **Corriger une date, un titre, une durée :** `src/data/`. Les tests vérifient que les durées des morceaux retombent sur celles des albums.
- **Changer les couleurs d'un étage :** `src/data/etages.ts`. Les tests refusent un texte sous 4,5:1 de contraste.
- **Réécrire un chapitre :** `src/components/etages/`.

## Choix techniques

- [Astro](https://astro.build) produit du HTML statique. Le JavaScript se limite au ciel, à la recherche, au globe et à quelques interactions.
- Les titres sont calés à la largeur de la page au moment du build, avec les vraies mesures de la police. Rien ne bouge au chargement.
- Sans WebGL, le ciel et ses astres sont dessinés en CSS. Avec « réduire les animations », le mouvement s'arrête.
- Les anciennes adresses (`PAGES/success.html`, `aboutme.html`, `contact.html`) redirigent vers les nouvelles.

## Sources et droits

Les sources sont listées sur la page À propos et dans `src/data/sources.ts`. Les musiques, pochettes et photographies appartiennent à leurs auteurs. Anybody et Piazzolla sont sous licence OFL, le fond de carte vient de Natural Earth.
