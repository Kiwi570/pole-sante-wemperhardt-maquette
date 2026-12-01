# Rapport d’audit

Projet : `pole-sante-wemperhardt-maquette` · 01/12/2026 18:08:43 · 1 min · 4 page(s) · audit standard ciblé sur /,/404,/le-pole,/rendez-vous (étapes : fichiers, mesures)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261201-170718-standard-cible-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **4**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (44), balayage (3)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-160924-rapide | rapide | toutes | toutes | 22 | 23 | 1 | échecs |
| 20261201-162915-standard | standard | toutes | toutes | 33 | 18 | 1 | échecs |
| 20261201-164912-standard | standard | toutes | toutes | 6 | 12 | 1 | échecs |
| **20261201-170718-standard-cible-partiel** (celle-ci) | standard | /,/404,/le-pole,/rendez-vous | fichiers, mesures | 1 | 4 | 0 | échecs |

## Échecs

### contraste sur image (1)

- **contraste sur image** — `/404` — section#debut > div.conteneur.introuvable-texte > p.hero-actions:nth-of-type(2) > a.bouton.bouton--contour:nth-of-type(2) « Voir les professionnels » — 4.45:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `rendez-vous.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (3)

- **section sans visuel** — `/` — section#reperes « Le pôle en quelques repères 12 professionnels de s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/le-pole` — section#fonctionnement « FONCTIONNEMENT Comment ça marche 01 Uniquement sur » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, +4)_
- **section sans visuel** — `/le-pole` — section#fonctionnement « Comment ça marche 01 Uniquement sur rendez-vous Ch » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 3 étape(s) notée(s), 43 min de travail, 20 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /le-pole, /rendez-vous.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404 --seulement=fichiers,mesures
```
