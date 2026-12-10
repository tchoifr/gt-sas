# Contenus à compléter ou à valider avant la mise en production

Le site est **indexable** depuis le 10 décembre 2026 (`"indexable": true` dans `site.config.json`, `siteUrl` = `https://natam.fr/`). Les éléments ci-dessous apparaissent donc publiquement tant qu'ils ne sont pas complétés.

## Informations légales (page « Informations légales ») — `site.config.json` › `legal`

Renseignées le 9 décembre 2026 d'après l'annuaire des entreprises (data.gouv.fr, SIREN 918 599 218) :
SIRET 918 599 218 00016, RCS Marseille, siège (55 chemin de Château Gombert, 13013 Marseille), président Mathieu Muller (= directeur de la publication), créée le 28/07/2022.

Affichées « À compléter » tant qu'elles sont vides :

- [ ] **Capital social** : absent des données ouvertes accessibles — à lire sur le Kbis, puis renseigner `legal.capital`
- [ ] TVA intracommunautaire : le numéro calculé (FR21 918 599 218) est **invalide** sur VIES, donc non publié ; la ligne est masquée tant que `legal.tva` est vide. À renseigner si l'entreprise est assujettie.
- [ ] Durée de conservation des données du formulaire
- [ ] Conditions d'utilisation : clauses (liens externes, responsabilité, droit applicable) — dans `src/pages/informations-legales.html`
- [ ] Hébergeur : actuellement GitHub Pages ; à changer si le site migre (OVH, etc.)

> Les SIRET/RCS/adresse de l'ancien site NATAM sont ceux d'une entreprise individuelle : ils n'ont volontairement pas été repris pour GT SAS (société distincte).

## Coordonnées — `site.config.json` › `contact`

- [x] Email : `natam.business@gmail.com` (confirmé par le client le 9 décembre 2026)
- [ ] Téléphone `+33 7 49 59 13 37` : repris de l'ancien site NATAM — à confirmer
- [ ] Adresse postale en pied de page / page Contact et horaires : masqués. Le siège n'apparaît que dans les mentions légales (c'est une résidence : à n'afficher ailleurs que si vous le souhaitez, via `contact.address`)
- [ ] Page LinkedIn : actuellement `linkedin.com/company/natam` — à remplacer par celle de GT SAS si elle existe
- [ ] Délai de réponse : « 48 heures » (repris de l'ancien site) — à confirmer

## Étude de cas Mon Plan Résilience 976 — `site.config.json` › `mpr`

Champs masqués tant qu'ils sont vides :

- [ ] Porteur du projet
- [ ] Date de mise en ligne
- [ ] URL de la plateforme
- [ ] Vidéo de démonstration (URL d'un `.mp4` ou d'un lecteur embarquable) — sinon la mention « Vidéo à venir » s'affiche. Une vidéo « parcours complet » (≈ 20 Mo, `.webm`) existe dans le dossier JNR : à compresser puis héberger si vous souhaitez la publier (non fait : seuls les visuels ont été demandés).
- [ ] Visuels : composés à partir des **vraies captures** de l'application (dossier `JNR 2026 976/produit/screens app`, hors dépôt). Seuls les 5 WebP composés sont dans `src/assets/img/mpr-*.webp` ; ils montrent l'état actuel de l'app (mentions « À valider » incluses). Aucune capture mobile fournie : les fenêtres sont des vues ordinateur. À refaire si l'interface évolue.
- [ ] Textes de l'étude de cas alignés sur l'application réelle (diagnostic de 24 questions, score /100, checklist, kit, fiches sourcées, 10 capsules vidéo, export PDF). À valider avec vous, notamment « dix capsules » (certains contenus sont encore « à valider » dans l'app).
- [ ] Adresse publique de la plateforme (`mpr.url`) : le dossier cite `resilience-976.fr`, mais je n'ai pas pu confirmer qu'elle est en ligne (erreur de certificat à la connexion) — non publiée.
- [ ] Chiffres clés / résultats (non fournis : section volontairement absente)
- [ ] Motif ou catégorie du prix JNR 2026 et date de la remise
- [ ] Texte « Perspectives » : repris de la maquette, à valider

## Entreprise

- [ ] Histoire : « Créée à Marseille en 2022 » (registre officiel) ; fondateur·rice et étapes clés non détaillés (texte volontairement sobre). Les références de 2021 (Euphoria Marseille, Eau Service de Bébé) sont antérieures à la SAS : la page Réalisations précise « certains sous la marque NATAM ».
- [ ] Secteurs d'expérience cités (banque, télécoms, formation, santé, tourisme, services) : repris de l'ancien site, à confirmer
- [ ] Photo d'équipe : remplacée par une illustration (aucune photo fournie)
- [ ] **Équipe** (section « Une équipe pour répondre à vos besoins ») : 4 prénoms + rôles (Yann : business developer ; François, Grégory : développeurs full stack senior ; Mathieu : chef de projet et développeur full stack senior). Chérifa retirée à la demande du client le 10 décembre 2026 ; François passé de « développeur full stack » à « développeur full stack senior ». **À confirmer** : que ces personnes font bien partie de GT SAS et qu'elles acceptent d'être citées. Pas de nom de famille, pas de photo : des initiales en pastille. Les photos de l'ancien dépôt sont de petites photos d'identité (200 px), trop faibles pour être réutilisées telles quelles — à remplacer par de vraies photos si souhaité (`.team-card` dans `src/pages/entreprise.html`).

## Réalisations et actualités

- [ ] **Références clients** (page Réalisations + bandeau de l'accueil) : Chanvria Store (2022), Euphoria Marseille (2021), Eau Service de Bébé (2021), Close Info (application mobile, site, back-office, blog), repris de l'ancien site NATAM à la demande de l'équipe. **À confirmer** : accord de chaque client pour être cité ; années (Close Info n'en a pas) ; périmètre exact de chaque mission. Aucun lien ni capture : les sites d'origine ne répondent plus (domaines introuvables). Aucun témoignage inventé.
- [ ] **Livradois Automobiles** (étude de cas `realisations/livradois-automobiles/`, carte « Outils métier » de l'accueil) : texte tiré des fonctions réellement présentes dans le code (tableau de bord, planning, stock, préparation, demandes, ventes, droits, journal d'audit) et des sites de présentation. **À confirmer** : accord du garage pour être cité avec ses captures ; le tableau de bord n'est volontairement pas lié (accès réservé, seule l'adresse publique du site est liée). Captures du tableau de bord = données de démonstration. Les photos de véhicules des captures sont des images de démonstration : vérifier leur licence avant de garder les captures de catalogue. Aucun chiffre d'usage affiché.
- [ ] **Cap Calanques** (étude de cas `realisations/cap-calanques/`, carte « Territoires » de l'accueil, remplace « Sites et services pour les collectivités ») : application qui numérise la carte du Parc national des Calanques (Marseille), premier déploiement chez JJ Location Bateaux sous le nom « JJ en mer ». **À confirmer** : le nom « Cap Calanques » (vérifier qu'il n'est pas déjà utilisé) ; accord de JJ Location Bateaux ; aucun partenariat ni aval du Parc national n'est affirmé, à ajouter seulement s'il existe ; la clause de géolocalisation du contrat est à faire valider juridiquement (non traitée sur le site). Liens externes : `jj-location-bateau.netlify.app` (sous-domaine Netlify, à remplacer par le vrai domaine quand il sera en ligne). Volontairement non mentionnés : application Android (jamais compilée), rappels e-mail (envoi non actif), durées de conservation précises des positions.
- [ ] Actualités : une seule publiée (la distinction JNR 2026) ; date à ajouter

## Mode nuit

Bouton lune/soleil dans l'en-tête. Par défaut le site suit le réglage du système (clair/sombre) ; le choix de l'internaute est mémorisé dans son navigateur (`localStorage`, clé `gt-theme`, aucune donnée envoyée). Mentionné dans « Informations légales › Gestion des cookies ». Contrastes WCAG AA vérifiés dans les deux thèmes.
Les couleurs du thème sombre sont toutes dans le bloc `html[data-theme="dark"]` de `src/assets/css/style.css`.

## Formulaire de contact

Le site étant statique, le formulaire ouvre la messagerie de l'internaute avec le message prérempli (aucune donnée stockée).
Pour un envoi direct sans messagerie : brancher un service de formulaire (ex. Formspree, Brevo) ou un petit backend, dans `src/assets/js/main.js`.
