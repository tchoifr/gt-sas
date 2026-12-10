# GT SAS — site vitrine

Site institutionnel statique (HTML/CSS/JS, sans dépendance ni framework), généré par un script Node et publié sur GitHub Pages.

## Structure

```
site.config.json     coordonnées, informations légales, infos du projet phare (un seul endroit)
build.mjs            générateur : src/ → dist/
src/pages/*.html     une page = un fichier (front-matter + contenu)
src/partials/        gabarit commun, en-tête, pied de page
src/assets/          CSS, JS, polices (hébergées localement), images
```

## Commandes

```bash
node build.mjs            # génère dist/
node scripts/preview.mjs  # aperçu sur http://localhost:4000 (après le build)
```

Chaque `push` sur `main` rebuild et redéploie le site (`.github/workflows/pages.yml`).

## Contenus à compléter

Voir [TODO-CONTENU.md](TODO-CONTENU.md). La plupart se règlent dans `site.config.json`.

## Passer en production

Le site est publié sur https://natam.fr/ (domaine personnalisé GitHub Pages) et **indexable** (`"indexable": true`, `robots.txt` et `sitemap.xml` générés).

- Pour bloquer temporairement l'indexation : passer `"indexable"` à `false` dans `site.config.json` (balise `noindex` + `robots.txt` en `Disallow`).
- Si le domaine change : modifier `"siteUrl"` dans `site.config.json` (canonical, sitemap et Open Graph en dépendent).
- Compléter les informations légales restantes (capital social…) dans `site.config.json` : voir `TODO-CONTENU.md`.
