# Rapport d’audit

Projet : `pole-sante-wemperhardt-maquette` · 01/12/2026 19:59:23 · 1 min · 2 page(s) · audit standard ciblé sur /,/professionnels (étapes : fichiers, mesures)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261201-185835-standard-cible-partiel` · version ?v=2
- Échecs : **1**
- À regarder : **3**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (22), balayage (2)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-184221-standard | standard | toutes | toutes | 9 | 23 | 1 | échecs |
| **20261201-185835-standard-cible-partiel** (celle-ci) | standard | /,/professionnels | fichiers, mesures | 1 | 3 | 0 | échecs |

## Échecs

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — li.portrait:nth-of-type(8) > div.portrait-volet > div.face.face--avant:nth-of-type(1) > p.portrait-metier:nth-of-type(1) « Psychomotricienne » — avec li.portrait:nth-of-type(9) > div.portrait-volet > div.face.face--avant:nth-of-type(1) > p.portrait-metier:nth-of-type(1) « Diététicienne » _(320×568 normal, 320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `rendez-vous.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### section sans visuel (1)

- **section sans visuel** — `/` — section#reperes « Le pôle en quelques repères 12 professionnels de s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=2
- Audit standard : étapes lourdes sur /, /professionnels.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/ --seulement=fichiers,mesures
```
