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

## Réalisations et actualités

- [ ] Autres études de cas : les références historiques NATAM (Close Info, Eau Service de Bébé, Euphoria Marseille, Chanvria Store) ne sont **pas** publiées — à ajouter une fois l'accord des clients confirmé
- [ ] Visuels « Outils métier » et « Territoires » : illustrations génériques (pas des réalisations clients)
- [ ] Actualités : une seule publiée (la distinction JNR 2026) ; date à ajouter

## Formulaire de contact

Le site étant statique, le formulaire ouvre la messagerie de l'internaute avec le message prérempli (aucune donnée stockée).
Pour un envoi direct sans messagerie : brancher un service de formulaire (ex. Formspree, Brevo) ou un petit backend, dans `src/assets/js/main.js`.
