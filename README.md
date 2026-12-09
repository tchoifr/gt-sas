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

1. Compléter les informations légales dans `site.config.json`.
2. Passer `"indexable"` à `true` (le site est volontairement en `noindex` tant qu'il n'est pas validé).
3. Si un domaine personnalisé est branché sur GitHub Pages, l'URL du site est reprise automatiquement au build.
