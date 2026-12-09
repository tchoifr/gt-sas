# Contenus à compléter ou à valider avant la mise en production

Le site est en `noindex` (invisible des moteurs de recherche) tant que `"indexable": true` n'est pas posé dans `site.config.json`.

## Informations légales (page « Informations légales ») — `site.config.json` › `legal`

Affichées « À compléter » tant qu'elles sont vides :

- [ ] Capital social, RCS, SIRET, TVA intracommunautaire de **GT SAS**
- [ ] Siège social
- [ ] Directeur·rice de la publication
- [ ] Durée de conservation des données du formulaire
- [ ] Conditions d'utilisation : clauses (liens externes, responsabilité, droit applicable) — dans `src/pages/informations-legales.html`
- [ ] Hébergeur : actuellement GitHub Pages ; à changer si le site migre (OVH, etc.)

> Les SIRET/RCS/adresse de l'ancien site NATAM sont ceux d'une entreprise individuelle : ils n'ont volontairement pas été repris pour GT SAS (société distincte).

## Coordonnées — `site.config.json` › `contact`

- [ ] Email et téléphone : repris de l'ancien site NATAM (`contact@natam.fr`, `+33 7 49 59 13 37`) — à confirmer pour GT SAS
- [ ] Adresse postale et horaires : non renseignés, donc masqués
- [ ] Page LinkedIn : actuellement `linkedin.com/company/natam` — à remplacer par celle de GT SAS si elle existe
- [ ] Délai de réponse : « 48 heures » (repris de l'ancien site) — à confirmer

## Étude de cas Mon Plan Résilience 976 — `site.config.json` › `mpr`

Champs masqués tant qu'ils sont vides :

- [ ] Porteur du projet
- [ ] Date de mise en ligne
- [ ] URL de la plateforme
- [ ] Vidéo de démonstration (URL d'un `.mp4` ou d'un lecteur embarquable) — sinon la mention « Vidéo à venir » s'affiche
- [ ] Chiffres clés / résultats (non fournis : section volontairement absente)
- [ ] Motif ou catégorie du prix JNR 2026 et date de la remise
- [ ] Texte « Perspectives » : repris de la maquette, à valider

## Entreprise

- [ ] Histoire : année de création, fondateur·rice, étapes clés (texte volontairement sobre)
- [ ] Secteurs d'expérience cités (banque, télécoms, formation, santé, tourisme, services) : repris de l'ancien site, à confirmer
- [ ] Photo d'équipe : remplacée par une illustration (aucune photo fournie)
- [ ] **Équipe** (section « Une équipe pour répondre à vos besoins ») : 5 prénoms + rôles repris de l'ancien site NATAM (Yann, Chérifa : business developers ; François, Grégory, Mathieu : équipe technique). **À confirmer** : que ces personnes font bien partie de GT SAS, leurs rôles actuels, et qu'elles acceptent d'être citées. Pas de nom de famille, pas de photo : des initiales en pastille. Les photos de l'ancien dépôt sont de petites photos d'identité (200 px), trop faibles pour être réutilisées telles quelles — à remplacer par de vraies photos si souhaité (`.team-card` dans `src/pages/entreprise.html`).

## Réalisations et actualités

- [ ] **Références clients** (page Réalisations + bandeau de l'accueil) : Chanvria Store (2022), Euphoria Marseille (2021), Eau Service de Bébé (2021), Close Info (application mobile, site, back-office, blog), repris de l'ancien site NATAM à la demande de l'équipe. **À confirmer** : accord de chaque client pour être cité ; années (Close Info n'en a pas) ; périmètre exact de chaque mission. Aucun lien ni capture : les sites d'origine ne répondent plus (domaines introuvables). Aucun témoignage inventé.
- [ ] Visuels « Outils métier » et « Territoires » : illustrations génériques (pas des réalisations clients)
- [ ] Actualités : une seule publiée (la distinction JNR 2026) ; date à ajouter

## Mode nuit

Bouton lune/soleil dans l'en-tête. Par défaut le site suit le réglage du système (clair/sombre) ; le choix de l'internaute est mémorisé dans son navigateur (`localStorage`, clé `gt-theme`, aucune donnée envoyée). Mentionné dans « Informations légales › Gestion des cookies ». Contrastes WCAG AA vérifiés dans les deux thèmes.
Les couleurs du thème sombre sont toutes dans le bloc `html[data-theme="dark"]` de `src/assets/css/style.css`.

## Formulaire de contact

Le site étant statique, le formulaire ouvre la messagerie de l'internaute avec le message prérempli (aucune donnée stockée).
Pour un envoi direct sans messagerie : brancher un service de formulaire (ex. Formspree, Brevo) ou un petit backend, dans `src/assets/js/main.js`.
